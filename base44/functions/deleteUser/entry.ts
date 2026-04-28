import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Delete membership record
    const memberships = await base44.asServiceRole.entities.Membership.filter({ user_email: user.email });
    for (const m of memberships) {
      await base44.asServiceRole.entities.Membership.delete(m.id);
    }

    // Delete RSVPs
    const rsvps = await base44.asServiceRole.entities.RSVP.filter({ user_email: user.email });
    for (const r of rsvps) {
      await base44.asServiceRole.entities.RSVP.delete(r.id);
    }

    // Delete initiation applications
    const apps = await base44.asServiceRole.entities.InitiationApplication.filter({ user_email: user.email });
    for (const a of apps) {
      await base44.asServiceRole.entities.InitiationApplication.delete(a.id);
    }

    // Delete the user record
    await base44.asServiceRole.entities.User.delete(user.id);

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});