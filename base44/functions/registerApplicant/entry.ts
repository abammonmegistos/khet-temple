import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email: rawEmail, password, full_name, username, location, magical_practice, why_seeking_membership, practice_goals, why_esoteric_community } = await req.json();

    if (!rawEmail || !password || !full_name || !username || !location || !magical_practice || !why_seeking_membership || !practice_goals || !why_esoteric_community) {
      return Response.json({ error: 'All fields are required' }, { status: 400 });
    }

    // Normalize email to lowercase to prevent case-sensitivity issues with RLS lookups
    const email = rawEmail.trim().toLowerCase();

    // Register the user account (Base44 automatically sends an OTP email)
    try {
      await base44.auth.register({
        email,
        password
      });
    } catch (regError) {
      const msg = regError.message || 'Registration failed';
      if (msg.includes('already exists')) {
        return Response.json({ error: 'An account with this email already exists. Please log in instead.' }, { status: 400 });
      }
      return Response.json({ error: msg }, { status: 400 });
    }

    // Create pending_verification membership using service role
    await base44.asServiceRole.entities.Membership.create({
      user_email: email,
      full_name,
      username,
      location,
      magical_practice,
      why_seeking_membership,
      practice_goals,
      why_esoteric_community,
      status: 'pending_verification',
      email_verified: false,
      start_date: new Date().toISOString().split('T')[0],
      discount_code: 'WASPSH144'
    });

    return Response.json({ success: true, message: 'Account created. Please check your email for a verification code.' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});