import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email: rawEmail, otpCode } = await req.json();

    if (!rawEmail || !otpCode) {
      return Response.json({ error: 'Email and verification code are required' }, { status: 400 });
    }

    // Normalize email to lowercase to match how it's stored
    const email = rawEmail.trim().toLowerCase();

    // Verify the OTP with Base44's built-in auth system
    // This is required so the user can actually log in later
    try {
      await base44.auth.verifyOtp({ email, otpCode });
    } catch (otpError) {
      const msg = otpError.message || 'Verification failed';
      return Response.json({ error: msg }, { status: 400 });
    }

    // Update membership to pending (awaiting admin review)
    // Try exact match first, then case-insensitive fallback, and normalize on update
    let memberships = await base44.asServiceRole.entities.Membership.filter({ user_email: email });
    if (memberships.length === 0) {
      const allMemberships = await base44.asServiceRole.entities.Membership.list();
      memberships = allMemberships.filter(m => m.user_email?.toLowerCase() === email);
    }
    if (memberships.length > 0) {
      await base44.asServiceRole.entities.Membership.update(memberships[0].id, {
        user_email: email,
        status: 'pending',
        email_verified: true
      });
    }

    return Response.json({ success: true, message: 'Email verified. Your application is now under review.' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});