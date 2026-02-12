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
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get the student's enrollments
    const enrollments = await base44.asServiceRole.entities.StudentEnrollment.filter({
      student_email: user.email
    });

    if (enrollments.length === 0) {
      return Response.json({ success: true, message: 'No enrollments found', synced: 0 });
    }

    // Get student membership for canvas user id
    const memberships = await base44.asServiceRole.entities.Membership.filter({
      user_email: user.email
    });
    const membership = memberships.find(m => m.is_student);
    if (!membership) {
      return Response.json({ error: 'Student membership not found' }, { status: 404 });
    }

    const canvasUserId = membership.canvas_user_id;
    if (!canvasUserId) {
      return Response.json({ error: 'Canvas User ID not set. Please enter your Canvas User ID in your profile.' }, { status: 400 });
    }

    // We need an instructor's API key to query Canvas.
    // Find the instructor for each course and use their credentials.
    // Get all admin users who have canvas credentials
    const allUsers = await base44.asServiceRole.entities.User.list();
    const instructors = allUsers.filter(u => u.canvas_api_token && u.canvas_api_url);

    if (instructors.length === 0) {
      return Response.json({ error: 'No instructor Canvas credentials found. Please contact your administrator.' }, { status: 400 });
    }

    // Get portal courses for enrollment matching
    const allPortalCourses = await base44.asServiceRole.entities.PortalCourse.list();
    const portalCourseMap = {};
    allPortalCourses.forEach(pc => { portalCourseMap[pc.portal_course_code] = pc; });

    // Get existing assignments for this student
    const existingAssignments = await base44.asServiceRole.entities.Assignment.filter({
      student_email: user.email
    });

    let syncedCount = 0;
    let assignmentsSynced = 0;

    for (const enrollment of enrollments) {
      const portalCourse = portalCourseMap[enrollment.portal_course_code];
      if (!portalCourse) continue;

      // Find instructor with canvas credentials matching this course
      const instructor = instructors.find(i => {
        return i.email?.toLowerCase() === portalCourse.instructor_email?.toLowerCase();
      }) || instructors[0]; // fallback to first available instructor

      const baseUrl = instructor.canvas_api_url.replace(/\/+$/, '');
      const token = instructor.canvas_api_token;

      async function canvasFetch(path) {
        const url = `${baseUrl}/api/v1${path}`;
        const res = await fetch(url, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error(`Canvas API error ${res.status}`);
        return res.json();
      }

      const canvasCourseId = portalCourse.canvas_course_id;

      // Get enrollment data for this student in this course
      try {
        const courseEnrollments = await canvasFetch(
          `/courses/${canvasCourseId}/enrollments?user_id=${canvasUserId}&type[]=StudentEnrollment`
        );

        if (courseEnrollments.length > 0) {
          const courseEnrollment = courseEnrollments[0];
          const currentGrade = courseEnrollment.grades?.current_score || null;
          const letterGrade = currentGrade != null ? calcLetterGrade(currentGrade) : null;

          let completionStatus = 'in_progress';
          if (courseEnrollment.enrollment_state === 'completed' || courseEnrollment.enrollment_state === 'concluded') {
            completionStatus = 'completed';
          } else if (courseEnrollment.enrollment_state === 'inactive' || courseEnrollment.enrollment_state === 'deleted') {
            completionStatus = 'dropped';
          }

          // Get progress
          let progressPercentage = 0;
          try {
            const modules = await canvasFetch(`/courses/${canvasCourseId}/modules?per_page=100`);
            if (modules.length > 0) {
              const totalItems = modules.reduce((sum, m) => sum + (m.items_count || 0), 0);
              const completedItems = modules.filter(m => m.state === 'completed').reduce((sum, m) => sum + (m.items_count || 0), 0);
              progressPercentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
            }
          } catch (e) {
            console.log(`Could not fetch modules for course ${canvasCourseId}`);
          }

          await base44.asServiceRole.entities.StudentEnrollment.update(enrollment.id, {
            current_grade: currentGrade,
            letter_grade: letterGrade,
            progress_percentage: progressPercentage,
            completion_status: completionStatus,
            last_activity_date: courseEnrollment.last_activity_at || null,
            last_sync_date: new Date().toISOString()
          });

          // Sync assignments
          try {
            const courseAssignments = await canvasFetch(`/courses/${canvasCourseId}/assignments?per_page=100&order_by=due_at`);
            const submissions = await canvasFetch(`/courses/${canvasCourseId}/students/submissions?student_ids[]=${canvasUserId}&per_page=100`);
            const submissionMap = {};
            submissions.forEach(s => { submissionMap[s.assignment_id] = s; });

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
                student_email: user.email,
                course_id: enrollment.id,
                course_name: portalCourse.course_name,
                course_code: portalCourse.course_code,
                assignment_name: assignment.name,
                due_date: assignment.due_at || null,
                submission_status: submissionStatus,
                grade: grade,
                points_possible: assignment.points_possible || 0,
                canvas_assignment_id: String(assignment.id),
                canvas_assignment_url: assignment.html_url || `${baseUrl}/courses/${canvasCourseId}/assignments/${assignment.id}`
              };

              const existingAssignment = existingAssignments.find(
                a => a.canvas_assignment_id === String(assignment.id) && a.course_id === enrollment.id
              );
              if (existingAssignment) {
                await base44.asServiceRole.entities.Assignment.update(existingAssignment.id, assignmentPayload);
              } else {
                const created = await base44.asServiceRole.entities.Assignment.create(assignmentPayload);
                existingAssignments.push({ ...assignmentPayload, id: created.id });
              }
              assignmentsSynced++;
            }
          } catch (e) {
            console.log(`Could not sync assignments for course ${canvasCourseId}: ${e.message}`);
          }

          syncedCount++;
        }
      } catch (e) {
        console.log(`Could not sync enrollment for course ${canvasCourseId}: ${e.message}`);
      }
    }

    return Response.json({
      success: true,
      synced: syncedCount,
      assignments_synced: assignmentsSynced
    });

  } catch (error) {
    console.error('syncStudentProgress error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});