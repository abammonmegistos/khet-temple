import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const body = await req.json();
    const eventData = body.data;
    const eventType = body.event?.type;

    // If triggered by automation, sync just that one membership
    if (eventData && eventData.user_email) {
      await syncSingleMembership(base44, eventData);
      return Response.json({ success: true, message: `Synced membership for ${eventData.user_email}` });
    }

    // Otherwise, do a full sync of all active memberships (manual trigger)
    const user = await base44.auth.me();
    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const memberships = await base44.asServiceRole.entities.Membership.filter({ status: 'active' });
    let synced = 0;

    for (const membership of memberships) {
      await syncSingleMembership(base44, membership);
      synced++;
    }

    return Response.json({ success: true, message: `Synced ${synced} memberships to users` });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});

async function syncSingleMembership(base44, membership) {
  const emailLower = membership.user_email.toLowerCase();
  const allUsers = await base44.asServiceRole.entities.User.list();
  const users = allUsers.filter(u => u.email.toLowerCase() === emailLower);
  if (users.length === 0) return;

  const user = users[0];
  const updates = {};

  if (membership.username && membership.username !== user.username) updates.username = membership.username;
  if (membership.location && membership.location !== user.location) updates.location = membership.location;
  if (membership.magical_practice && membership.magical_practice !== user.magical_practice) updates.magical_practice = membership.magical_practice;
  if (membership.membership_id && membership.membership_id !== user.membership_id) updates.membership_id = membership.membership_id;

  if (Object.keys(updates).length > 0) {
    await base44.asServiceRole.entities.User.update(user.id, updates);
  }
}