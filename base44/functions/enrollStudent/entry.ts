import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { portal_course_code } = body;

    if (!portal_course_code) {
      return Response.json({ error: 'portal_course_code is required' }, { status: 400 });
    }

    // Get the portal course
    const allPortal = await base44.asServiceRole.entities.PortalCourse.filter({
      portal_course_code: portal_course_code
    });
    const portalCourse = allPortal[0];
    if (!portalCourse) {
      return Response.json({ error: 'Course not found' }, { status: 404 });
    }

    // Get student membership
    const allMemberships = await base44.asServiceRole.entities.Membership.filter({
      user_email: user.email
    });
    const membership = allMemberships.find(m => m.is_student && (m.student_status === 'active'));
    if (!membership) {
      return Response.json({ error: 'Active student membership required' }, { status: 403 });
    }

    // Check if already enrolled
    const existingEnrollments = await base44.asServiceRole.entities.StudentEnrollment.filter({
      student_email: user.email,
      portal_course_code: portal_course_code
    });
    if (existingEnrollments.length > 0) {
      return Response.json({
        success: true,
        already_enrolled: true,
        enrollment_secret_url: portalCourse.enrollment_secret_url
      });
    }

    // Create enrollment record
    await base44.asServiceRole.entities.StudentEnrollment.create({
      student_email: user.email,
      student_id: membership.student_id || '',
      portal_course_code: portal_course_code,
      canvas_course_id: portalCourse.canvas_course_id,
      enrollment_date: new Date().toISOString(),
      completion_status: 'in_progress',
      progress_percentage: 0,
      last_sync_date: new Date().toISOString()
    });

    // Increment enrollment count
    await base44.asServiceRole.entities.PortalCourse.update(portalCourse.id, {
      enrollment_count: (portalCourse.enrollment_count || 0) + 1
    });

    return Response.json({
      success: true,
      already_enrolled: false,
      enrollment_secret_url: portalCourse.enrollment_secret_url
    });

  } catch (error) {
    console.error('enrollStudent error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});