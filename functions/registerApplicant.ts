import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email, password, full_name, username, location, magical_practice } = await req.json();

    if (!email || !password || !full_name || !username || !location || !magical_practice) {
      return Response.json({ error: 'All fields are required' }, { status: 400 });
    }

    // Register the user account (this sends an OTP email automatically)
    await base44.auth.register({
      email,
      password,
      referral_code: null,
      turnstile_token: null
    });

    // Create pending_verification membership using service role
    await base44.asServiceRole.entities.Membership.create({
      user_email: email,
      full_name,
      username,
      location,
      magical_practice,
      status: 'pending_verification',
      email_verified: false,
      start_date: new Date().toISOString().split('T')[0],
      discount_code: 'WASPSH144'
    });

    return Response.json({ success: true, message: 'Account created. Please verify your email.' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});