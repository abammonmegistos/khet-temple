import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email } = await req.json();

    if (!email) {
      return Response.json({ error: 'Email is required' }, { status: 400 });
    }

    // Find the membership record
    const memberships = await base44.asServiceRole.entities.Membership.filter({ user_email: email });
    if (memberships.length === 0) {
      return Response.json({ error: 'No application found for this email' }, { status: 404 });
    }

    const membership = memberships[0];

    if (membership.email_verified) {
      return Response.json({ error: 'Email is already verified' }, { status: 400 });
    }

    // Generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Update the OTP on the membership record
    await base44.asServiceRole.entities.Membership.update(membership.id, {
      verification_code: otp
    });

    // Send new OTP email
    await base44.asServiceRole.integrations.Core.SendEmail({
      to: email,
      subject: "Your New Verification Code - The Adept's College of Magicians",
      body: `<h2>New Verification Code</h2>
<p>Dear ${membership.full_name},</p>
<p>Here is your new verification code: <strong style="font-size: 24px; letter-spacing: 4px;">${otp}</strong></p>
<p>Enter this code on the verification page to complete your application.</p>
<p>In Service,<br/>The Adept's College of Magicians</p>`
    });

    return Response.json({ success: true, message: 'New verification code sent. Please check your email.' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});