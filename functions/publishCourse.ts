import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Admin access required' }, { status: 403 });
    }

    const body = await req.json();
    const { synced_course_id, action } = body;

    if (!synced_course_id) {
      return Response.json({ error: 'synced_course_id is required' }, { status: 400 });
    }

    const allSynced = await base44.asServiceRole.entities.CanvasSyncedCourse.list();
    const syncedCourse = allSynced.find(c => c.id === synced_course_id);
    if (!syncedCourse) {
      return Response.json({ error: 'Synced course not found' }, { status: 404 });
    }

    if (action === 'unpublish') {
      // Remove from PortalCourse and mark as unpublished
      const portalCourses = await base44.asServiceRole.entities.PortalCourse.filter({
        canvas_course_id: syncedCourse.canvas_course_id
      });
      for (const pc of portalCourses) {
        await base44.asServiceRole.entities.PortalCourse.delete(pc.id);
      }
      await base44.asServiceRole.entities.CanvasSyncedCourse.update(synced_course_id, {
        published_to_portal: false,
        portal_course_code: ''
      });
      return Response.json({ success: true, action: 'unpublished' });
    }

    // Publish: Generate portal course code
    const allPortal = await base44.asServiceRole.entities.PortalCourse.list();
    const year = new Date().getFullYear();
    const nextNum = allPortal.length + 1;
    const portalCourseCode = `SEM-${year}-${String(nextNum).padStart(3, '0')}`;

    // Create PortalCourse
    await base44.asServiceRole.entities.PortalCourse.create({
      portal_course_code: portalCourseCode,
      canvas_course_id: syncedCourse.canvas_course_id,
      synced_course_id: synced_course_id,
      instructor_name: syncedCourse.instructor_name,
      instructor_email: syncedCourse.instructor_email,
      course_name: syncedCourse.course_name,
      course_code: syncedCourse.course_code,
      course_description: syncedCourse.course_description || '',
      enrollment_secret_url: syncedCourse.enrollment_secret_url || '',
      canvas_course_url: syncedCourse.canvas_course_url || '',
      term: syncedCourse.term || '',
      enrollment_count: 0,
      is_active: true,
      published_date: new Date().toISOString()
    });

    // Mark synced course as published
    await base44.asServiceRole.entities.CanvasSyncedCourse.update(synced_course_id, {
      published_to_portal: true,
      portal_course_code: portalCourseCode
    });

    return Response.json({
      success: true,
      action: 'published',
      portal_course_code: portalCourseCode
    });

  } catch (error) {
    console.error('publishCourse error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});