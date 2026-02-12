import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

const CANVAS_API_URL = Deno.env.get("CANVAS_API_URL"); 
const CANVAS_API_TOKEN = Deno.env.get("CANVAS_API_TOKEN");

async function canvasFetch(path) {
  const url = `${CANVAS_API_URL}/api/v1${path}`;
  const res = await fetch(url, {
    headers: { 'Authorization': `Bearer ${CANVAS_API_TOKEN}` }
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Canvas API error ${res.status}: ${text}`);
  }
  return res.json();
}

function calcLetterGrade(pct) {
  if (pct >= 93) return 'A';
  if (pct >= 90) return 'A-';
  if (pct >= 87) return 'B+';
  if (pct >= 83) return 'B';
  if (pct >= 80) return 'B-';
  if (pct >= 77) return 'C+';
  if (pct >= 73) return 'C';
  if (pct >= 70) return 'C-';
  if (pct >= 67) return 'D+';
  if (pct >= 60) return 'D';
  return 'F';
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { student_email, canvas_user_id } = body;

    if (!student_email) {
      return Response.json({ error: 'student_email is required' }, { status: 400 });
    }

    // If admin is syncing for a student, allow it. If student, only allow self.
    if (user.role !== 'admin' && user.email.toLowerCase() !== student_email.toLowerCase()) {
      return Response.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Step 1: Determine Canvas user ID
    let canvasUserId = canvas_user_id;
    
    if (!canvasUserId) {
      // Look up the membership to get stored canvas_user_id
      const memberships = await base44.asServiceRole.entities.Membership.filter({ user_email: student_email });
      const membership = memberships[0];
      if (membership?.canvas_user_id) {
        canvasUserId = membership.canvas_user_id;
      }
    }

    if (!canvasUserId) {
      // Try to find user by email in Canvas
      const canvasUsers = await canvasFetch(`/accounts/self/users?search_term=${encodeURIComponent(student_email)}`);
      const match = canvasUsers.find(u => u.login_id?.toLowerCase() === student_email.toLowerCase() || u.email?.toLowerCase() === student_email.toLowerCase());
      if (match) {
        canvasUserId = String(match.id);
        // Save canvas_user_id on membership
        const memberships = await base44.asServiceRole.entities.Membership.filter({ user_email: student_email });
        if (memberships[0]) {
          await base44.asServiceRole.entities.Membership.update(memberships[0].id, { canvas_user_id: canvasUserId });
        }
      } else {
        return Response.json({ error: 'Could not find student in Canvas LMS. Please set their Canvas User ID manually.', canvas_users_found: canvasUsers.length }, { status: 404 });
      }
    }

    // Step 2: Fetch enrollments (courses) for the user
    const enrollments = await canvasFetch(`/users/${canvasUserId}/enrollments?state[]=active&state[]=completed&per_page=50`);
    
    // Get existing courses in our DB for this student
    const existingCourses = await base44.asServiceRole.entities.StudentCourse.filter({ student_email: student_email });
    const existingCourseMap = {};
    existingCourses.forEach(c => { existingCourseMap[c.canvas_course_id] = c; });

    const courseIds = [...new Set(enrollments.map(e => e.course_id))];
    
    // Step 3: Fetch full course details and sync
    const syncedCourses = [];
    const syncedAssignments = [];

    for (const courseId of courseIds) {
      const enrollment = enrollments.find(e => e.course_id === courseId);
      
      let courseData;
      try {
        courseData = await canvasFetch(`/courses/${courseId}?include[]=total_students&include[]=term`);
      } catch (e) {
        console.log(`Skipping course ${courseId}: ${e.message}`);
        continue;
      }

      // Determine enrollment status
      let enrollmentStatus = 'enrolled';
      if (enrollment.enrollment_state === 'completed' || enrollment.enrollment_state === 'concluded') {
        enrollmentStatus = 'completed';
      } else if (enrollment.enrollment_state === 'inactive' || enrollment.enrollment_state === 'deleted') {
        enrollmentStatus = 'dropped';
      }

      // Get grade info
      const currentGrade = enrollment.grades?.current_score || null;
      const letterGrade = currentGrade != null ? calcLetterGrade(currentGrade) : null;

      // Try to get instructor info
      let instructorName = '';
      let instructorEmail = '';
      try {
        const teachers = await canvasFetch(`/courses/${courseId}/users?enrollment_type[]=teacher&per_page=1`);
        if (teachers.length > 0) {
          instructorName = teachers[0].name || '';
          instructorEmail = teachers[0].email || '';
        }
      } catch (e) {
        console.log(`Could not fetch instructor for course ${courseId}`);
      }

      // Compute progress: completed_requirements / total_requirements if available
      let progressPercentage = 0;
      try {
        const progress = await canvasFetch(`/courses/${courseId}/modules?per_page=100`);
        if (progress.length > 0) {
          const totalItems = progress.reduce((sum, m) => sum + (m.items_count || 0), 0);
          const completedItems = progress.filter(m => m.state === 'completed').reduce((sum, m) => sum + (m.items_count || 0), 0);
          progressPercentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
        }
      } catch (e) {
        console.log(`Could not fetch modules for course ${courseId}`);
      }

      const courseCode = courseData.course_code || `COURSE-${courseId}`;
      const courseName = courseData.name || 'Unnamed Course';
      const termName = courseData.term?.name || '';
      const canvasCourseUrl = `${CANVAS_API_URL}/courses/${courseId}`;

      const coursePayload = {
        student_email: student_email,
        canvas_course_id: String(courseId),
        course_name: courseName,
        course_code: courseCode,
        enrollment_status: enrollmentStatus,
        current_grade: currentGrade,
        letter_grade: letterGrade,
        progress_percentage: progressPercentage,
        credit_hours: 3,
        instructor_name: instructorName,
        instructor_email: instructorEmail,
        term: termName,
        last_activity_date: enrollment.last_activity_at || null,
        canvas_course_url: canvasCourseUrl
      };

      // Upsert course
      const existing = existingCourseMap[String(courseId)];
      let courseRecordId;
      if (existing) {
        await base44.asServiceRole.entities.StudentCourse.update(existing.id, coursePayload);
        courseRecordId = existing.id;
      } else {
        const created = await base44.asServiceRole.entities.StudentCourse.create(coursePayload);
        courseRecordId = created.id;
      }
      syncedCourses.push({ courseId, courseName, courseRecordId });

      // Step 4: Fetch assignments for this course
      let courseAssignments;
      try {
        courseAssignments = await canvasFetch(`/courses/${courseId}/assignments?per_page=100&order_by=due_at`);
      } catch (e) {
        console.log(`Could not fetch assignments for course ${courseId}: ${e.message}`);
        continue;
      }

      // Fetch submissions for the student to get grades
      let submissions;
      try {
        submissions = await canvasFetch(`/courses/${courseId}/students/submissions?student_ids[]=${canvasUserId}&per_page=100`);
      } catch (e) {
        console.log(`Could not fetch submissions for course ${courseId}: ${e.message}`);
        submissions = [];
      }

      const submissionMap = {};
      submissions.forEach(s => { submissionMap[s.assignment_id] = s; });

      // Get existing assignments in our DB for this course+student
      const existingAssignments = await base44.asServiceRole.entities.Assignment.filter({ student_email: student_email, course_id: courseRecordId });
      const existingAssignmentMap = {};
      existingAssignments.forEach(a => { existingAssignmentMap[a.canvas_assignment_id] = a; });

      for (const assignment of courseAssignments) {
        const submission = submissionMap[assignment.id];
        
        let submissionStatus = 'not_submitted';
        let grade = null;

        if (submission) {
          if (submission.grade != null && submission.score != null) {
            submissionStatus = 'graded';
            grade = submission.score;
          } else if (submission.workflow_state === 'submitted' || submission.submitted_at) {
            submissionStatus = 'submitted';
          }
        }

        const assignmentPayload = {
          student_email: student_email,
          course_id: courseRecordId,
          course_name: courseName,
          course_code: courseCode,
          assignment_name: assignment.name,
          due_date: assignment.due_at || null,
          submission_status: submissionStatus,
          grade: grade,
          points_possible: assignment.points_possible || 0,
          canvas_assignment_id: String(assignment.id),
          canvas_assignment_url: assignment.html_url || `${CANVAS_API_URL}/courses/${courseId}/assignments/${assignment.id}`
        };

        const existingAssignment = existingAssignmentMap[String(assignment.id)];
        if (existingAssignment) {
          await base44.asServiceRole.entities.Assignment.update(existingAssignment.id, assignmentPayload);
        } else {
          await base44.asServiceRole.entities.Assignment.create(assignmentPayload);
        }
        syncedAssignments.push(assignment.name);
      }
    }

    return Response.json({
      success: true,
      student_email,
      canvas_user_id: canvasUserId,
      courses_synced: syncedCourses.length,
      assignments_synced: syncedAssignments.length,
      course_names: syncedCourses.map(c => c.courseName)
    });

  } catch (error) {
    console.error('syncCanvasData error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});