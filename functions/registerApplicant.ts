import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email, password, full_name, username, location, magical_practice } = await req.json();

    if (!email || !password || !full_name || !username || !location || !magical_practice) {
      return Response.json({ error: 'All fields are required' }, { status: 400 });
    }

    // Register the user account first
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

    // Login to get a valid session for OTP verification later
    try {
      await base44.auth.loginViaEmailPassword(email, password);
    } catch (loginErr) {
      // Non-critical — user was still created
      console.log('Auto-login after register failed:', loginErr.message);
    }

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

    // Send OTP verification email
    try {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      
      // Store OTP on the membership record for later verification
      const memberships = await base44.asServiceRole.entities.Membership.filter({ user_email: email });
      if (memberships.length > 0) {
        await base44.asServiceRole.entities.Membership.update(memberships[0].id, {
          verification_code: otp
        });
      }

      await base44.asServiceRole.integrations.Core.SendEmail({
        to: email,
        subject: "Verify Your Email - The Adept's College of Magicians",
        body: `<h2>Email Verification</h2>
<p>Dear ${full_name},</p>
<p>Thank you for applying to The Adept's College of Magicians.</p>
<p>Your verification code is: <strong style="font-size: 24px; letter-spacing: 4px;">${otp}</strong></p>
<p>Enter this code on the verification page to complete your application.</p>
<p>In Service,<br/>The Adept's College of Magicians</p>`
      });
    } catch (emailErr) {
      console.log('OTP email send failed:', emailErr.message);
    }

    return Response.json({ success: true, message: 'Account created. Please verify your email.' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});