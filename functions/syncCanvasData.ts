import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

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
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Admin access required' }, { status: 403 });
    }

    const body = await req.json();
    const { canvas_api_token, canvas_api_url } = body;

    if (!canvas_api_token || !canvas_api_url) {
      return Response.json({ error: 'canvas_api_token and canvas_api_url are required' }, { status: 400 });
    }

    const baseUrl = canvas_api_url.replace(/\/+$/, '');

    async function canvasFetch(path) {
      const url = `${baseUrl}/api/v1${path}`;
      const res = await fetch(url, {
        headers: { 'Authorization': `Bearer ${canvas_api_token}` }
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Canvas API error ${res.status}: ${text}`);
      }
      return res.json();
    }

    // Step 1: Get the instructor's own Canvas user profile
    const selfProfile = await canvasFetch('/users/self/profile');
    const instructorName = selfProfile.name || user.full_name;
    const instructorEmail = selfProfile.primary_email || selfProfile.login_id || user.email;

    // Step 2: Get courses where this teacher is an instructor
    const courses = await canvasFetch('/courses?enrollment_type=teacher&state[]=available&state[]=completed&per_page=100');

    // Step 3: Get all student memberships from our DB for matching
    const allMemberships = await base44.asServiceRole.entities.Membership.filter({ is_student: true });
    const membershipByEmail = {};
    allMemberships.forEach(m => {
      if (m.user_email) membershipByEmail[m.user_email.toLowerCase()] = m;
    });

    // Also get existing StudentCourse and Assignment records for upsert
    const allStudentCourses = await base44.asServiceRole.entities.StudentCourse.list();
    const allAssignments = await base44.asServiceRole.entities.Assignment.list();

    let totalCoursesSynced = 0;
    let totalStudentsSynced = 0;
    let totalAssignmentsSynced = 0;
    const syncedCourseNames = [];

    for (const course of courses) {
      const courseId = course.id;
      const courseName = course.name || 'Unnamed Course';
      const courseCode = course.course_code || `COURSE-${courseId}`;
      const termName = course.term?.name || '';
      const canvasCourseUrl = `${baseUrl}/courses/${courseId}`;

      // Get all student enrollments for this course
      let enrollments = [];
      try {
        enrollments = await canvasFetch(`/courses/${courseId}/enrollments?type[]=StudentEnrollment&per_page=100`);
      } catch (e) {
        console.log(`Could not fetch enrollments for course ${courseId}: ${e.message}`);
        continue;
      }

      // Get assignments for this course
      let courseAssignments = [];
      try {
        courseAssignments = await canvasFetch(`/courses/${courseId}/assignments?per_page=100&order_by=due_at`);
      } catch (e) {
        console.log(`Could not fetch assignments for course ${courseId}: ${e.message}`);
      }

      // Get progress (modules) for the course
      let modules = [];
      try {
        modules = await canvasFetch(`/courses/${courseId}/modules?per_page=100`);
      } catch (e) {
        console.log(`Could not fetch modules for course ${courseId}`);
      }

      let courseSyncedStudents = 0;

      for (const enrollment of enrollments) {
        // Try to match Canvas student to a local membership by email
        const canvasUserId = enrollment.user_id;
        let studentEmail = null;

        // Canvas enrollment includes user object with login_id
        if (enrollment.user?.login_id) {
          studentEmail = enrollment.user.login_id.toLowerCase();
        }
        if (!studentEmail && enrollment.user?.email) {
          studentEmail = enrollment.user.email.toLowerCase();
        }

        // If we can't determine email, try fetching the user profile
        if (!studentEmail) {
          try {
            const canvasUser = await canvasFetch(`/users/${canvasUserId}/profile`);
            studentEmail = (canvasUser.primary_email || canvasUser.login_id || '').toLowerCase();
          } catch (e) {
            console.log(`Could not get profile for Canvas user ${canvasUserId}`);
            continue;
          }
        }

        if (!studentEmail) continue;

        // Check if this student exists in our system
        const membership = membershipByEmail[studentEmail];
        if (!membership) {
          console.log(`No local student found for email: ${studentEmail}`);
          continue;
        }

        // Save canvas_user_id on membership if not set
        if (!membership.canvas_user_id) {
          await base44.asServiceRole.entities.Membership.update(membership.id, { canvas_user_id: String(canvasUserId) });
        }

        // Determine enrollment status
        let enrollmentStatus = 'enrolled';
        if (enrollment.enrollment_state === 'completed' || enrollment.enrollment_state === 'concluded') {
          enrollmentStatus = 'completed';
        } else if (enrollment.enrollment_state === 'inactive' || enrollment.enrollment_state === 'deleted') {
          enrollmentStatus = 'dropped';
        }

        // Grade info
        const currentGrade = enrollment.grades?.current_score || null;
        const letterGrade = currentGrade != null ? calcLetterGrade(currentGrade) : null;

        // Progress 
        let progressPercentage = 0;
        if (modules.length > 0) {
          const totalItems = modules.reduce((sum, m) => sum + (m.items_count || 0), 0);
          const completedItems = modules.filter(m => m.state === 'completed').reduce((sum, m) => sum + (m.items_count || 0), 0);
          progressPercentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
        }

        const coursePayload = {
          student_email: membership.user_email,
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

        // Upsert StudentCourse
        const existingCourse = allStudentCourses.find(
          c => c.student_email?.toLowerCase() === membership.user_email.toLowerCase() && c.canvas_course_id === String(courseId)
        );
        let courseRecordId;
        if (existingCourse) {
          await base44.asServiceRole.entities.StudentCourse.update(existingCourse.id, coursePayload);
          courseRecordId = existingCourse.id;
        } else {
          const created = await base44.asServiceRole.entities.StudentCourse.create(coursePayload);
          courseRecordId = created.id;
          allStudentCourses.push({ ...coursePayload, id: courseRecordId });
        }

        // Fetch submissions for this student
        let submissions = [];
        try {
          submissions = await canvasFetch(`/courses/${courseId}/students/submissions?student_ids[]=${canvasUserId}&per_page=100`);
        } catch (e) {
          console.log(`Could not fetch submissions for user ${canvasUserId} in course ${courseId}`);
        }
        const submissionMap = {};
        submissions.forEach(s => { submissionMap[s.assignment_id] = s; });

        // Sync assignments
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
            student_email: membership.user_email,
            course_id: courseRecordId,
            course_name: courseName,
            course_code: courseCode,
            assignment_name: assignment.name,
            due_date: assignment.due_at || null,
            submission_status: submissionStatus,
            grade: grade,
            points_possible: assignment.points_possible || 0,
            canvas_assignment_id: String(assignment.id),
            canvas_assignment_url: assignment.html_url || `${baseUrl}/courses/${courseId}/assignments/${assignment.id}`
          };

          const existingAssignment = allAssignments.find(
            a => a.student_email?.toLowerCase() === membership.user_email.toLowerCase() && a.canvas_assignment_id === String(assignment.id)
          );
          if (existingAssignment) {
            await base44.asServiceRole.entities.Assignment.update(existingAssignment.id, assignmentPayload);
          } else {
            const created = await base44.asServiceRole.entities.Assignment.create(assignmentPayload);
            allAssignments.push({ ...assignmentPayload, id: created.id });
          }
          totalAssignmentsSynced++;
        }

        courseSyncedStudents++;
        totalStudentsSynced++;
      }

      totalCoursesSynced++;
      syncedCourseNames.push(`${courseName} (${courseSyncedStudents} students)`);
    }

    return Response.json({
      success: true,
      instructor: instructorName,
      courses_synced: totalCoursesSynced,
      students_synced: totalStudentsSynced,
      assignments_synced: totalAssignmentsSynced,
      course_details: syncedCourseNames
    });

  } catch (error) {
    console.error('syncCanvasData error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});