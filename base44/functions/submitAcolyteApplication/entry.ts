import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: 'You must be signed in to apply.' }, { status: 401 });
    }

    const {
      full_name, username, location, magical_practice,
      why_seeking_membership, practice_goals, why_esoteric_community
    } = await req.json();

    if (!full_name || !username || !location || !magical_practice ||
        !why_seeking_membership || !practice_goals || !why_esoteric_community) {
      return Response.json({ error: 'All fields are required.' }, { status: 400 });
    }

    // Normalize email to lowercase to prevent case-sensitivity issues with RLS lookups
    const normalizedEmail = (user.email || '').trim().toLowerCase();

    // Block duplicates (check both exact and case-insensitive)
    const existing = await base44.asServiceRole.entities.Membership.filter({ user_email: normalizedEmail });
    if (existing.length > 0) {
      return Response.json({ error: 'You have already submitted an application.' }, { status: 400 });
    }
    const allMemberships = await base44.asServiceRole.entities.Membership.list();
    const dupe = allMemberships.find(m => m.user_email?.toLowerCase() === normalizedEmail);
    if (dupe) {
      return Response.json({ error: 'You have already submitted an application.' }, { status: 400 });
    }

    await base44.asServiceRole.entities.Membership.create({
      user_email: normalizedEmail,
      full_name,
      username,
      location,
      magical_practice,
      why_seeking_membership,
      practice_goals,
      why_esoteric_community,
      status: 'pending',
      email_verified: true,
      start_date: new Date().toISOString().split('T')[0],
      discount_code: 'WASPSH144'
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});