import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email, otpCode } = await req.json();

    if (!email || !otpCode) {
      return Response.json({ error: 'Email and verification code are required' }, { status: 400 });
    }

    // Find the membership record
    const memberships = await base44.asServiceRole.entities.Membership.filter({ user_email: email });
    if (memberships.length === 0) {
      return Response.json({ error: 'No application found for this email' }, { status: 404 });
    }

    const membership = memberships[0];

    // Check if already verified
    if (membership.email_verified) {
      return Response.json({ error: 'Email is already verified' }, { status: 400 });
    }

    // Verify the OTP code
    if (membership.verification_code !== otpCode) {
      return Response.json({ error: 'Invalid verification code. Please try again.' }, { status: 400 });
    }

    // Update membership to pending (awaiting admin review)
    await base44.asServiceRole.entities.Membership.update(membership.id, {
      status: 'pending',
      email_verified: true,
      verification_code: '' // Clear the code
    });

    return Response.json({ success: true, message: 'Email verified. Your application is now under review.' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});