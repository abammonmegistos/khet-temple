import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Admin access required' }, { status: 403 });
    }

    // Use server-side secrets — no need for user to pass credentials
    const canvas_api_token = Deno.env.get('CANVAS_API_TOKEN');
    const canvas_api_url = Deno.env.get('CANVAS_API_URL') || 'https://canvas.instructure.com';

    if (!canvas_api_token) {
      return Response.json({ error: 'CANVAS_API_TOKEN secret is not set' }, { status: 400 });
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

    // Get instructor profile
    const selfProfile = await canvasFetch('/users/self/profile');
    const instructorName = selfProfile.name || user.full_name;
    const instructorEmail = selfProfile.primary_email || selfProfile.login_id || user.email;

    // Get published courses where this user is teacher
    const courses = await canvasFetch('/courses?enrollment_type=teacher&state[]=available&published=true&per_page=100');

    // Get existing synced courses for upsert
    const existingSynced = await base44.asServiceRole.entities.CanvasSyncedCourse.filter({ instructor_email: instructorEmail });

    const syncedCourses = [];

    for (const course of courses) {
      const courseId = String(course.id);
      const courseName = course.name || 'Unnamed Course';
      const courseCode = course.course_code || `COURSE-${courseId}`;
      const canvasCourseUrl = `${baseUrl}/courses/${course.id}`;
      
      // Try to get the self-enrollment / join code URL
      let enrollmentSecretUrl = '';
      try {
        const courseDetail = await canvasFetch(`/courses/${course.id}?include[]=self_enrollment_url`);
        
        // Log all enrollment-related fields from the API response
        const enrollFields = {};
        for (const key of Object.keys(courseDetail)) {
          if (key.includes('enroll') || key.includes('join') || key.includes('self') || key.includes('secret') || key.includes('code') || key.includes('invite')) {
            enrollFields[key] = courseDetail[key];
          }
        }
        console.log(`Course ${courseId} (${courseName}) enrollment fields:`, JSON.stringify(enrollFields));
        
        if (courseDetail.self_enrollment_url) {
          enrollmentSecretUrl = courseDetail.self_enrollment_url;
        } else if (courseDetail.self_enrollment_code) {
          enrollmentSecretUrl = `${baseUrl}/enroll/${courseDetail.self_enrollment_code}`;
        }
        
        // Also try settings endpoint
        if (!enrollmentSecretUrl) {
          try {
            const settings = await canvasFetch(`/courses/${course.id}/settings`);
            const settingsEnrollFields = {};
            for (const key of Object.keys(settings)) {
              if (key.includes('enroll') || key.includes('join') || key.includes('self') || key.includes('secret') || key.includes('code') || key.includes('invite')) {
                settingsEnrollFields[key] = settings[key];
              }
            }
            console.log(`Course ${courseId} settings enrollment fields:`, JSON.stringify(settingsEnrollFields));
            if (settings.self_enrollment_code) {
              enrollmentSecretUrl = `${baseUrl}/enroll/${settings.self_enrollment_code}`;
            }
          } catch (settingsErr) {
            console.log(`Could not fetch settings for ${courseId}:`, settingsErr.message);
          }
        }
        
        console.log(`Course ${courseId} FINAL enrollment URL: "${enrollmentSecretUrl}"`);
      } catch (e) {
        console.log(`Error fetching enrollment for ${courseId}:`, e.message);
      }

      const payload = {
        canvas_course_id: courseId,
        instructor_email: instructorEmail,
        instructor_name: instructorName,
        course_name: courseName,
        course_code: courseCode,
        course_description: course.public_description || course.description || '',
        enrollment_secret_url: enrollmentSecretUrl,
        canvas_course_url: canvasCourseUrl,
        term: course.term?.name || '',
        start_date: course.start_at ? course.start_at.split('T')[0] : null,
        end_date: course.end_at ? course.end_at.split('T')[0] : null,
        sync_date: new Date().toISOString()
      };

      // Upsert
      const existing = existingSynced.find(s => s.canvas_course_id === courseId);
      if (existing) {
        // Preserve published state
        await base44.asServiceRole.entities.CanvasSyncedCourse.update(existing.id, payload);
        syncedCourses.push({ ...existing, ...payload });
      } else {
        const created = await base44.asServiceRole.entities.CanvasSyncedCourse.create({
          ...payload,
          published_to_portal: false,
          portal_course_code: ''
        });
        syncedCourses.push(created);
      }
    }

    return Response.json({
      success: true,
      instructor: instructorName,
      courses_synced: syncedCourses.length,
      courses: syncedCourses.map(c => ({
        id: c.id,
        canvas_course_id: c.canvas_course_id,
        course_name: c.course_name,
        course_code: c.course_code,
        published_to_portal: c.published_to_portal || false
      }))
    });

  } catch (error) {
    console.error('syncCanvasData error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});