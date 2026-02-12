import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email } = await req.json();

    if (!email) {
      return Response.json({ error: 'Email is required' }, { status: 400 });
    }

    // Use Base44's built-in resend OTP
    try {
      await base44.auth.resendOtp(email);
    } catch (resendError) {
      return Response.json({ error: resendError.message || 'Failed to resend code' }, { status: 400 });
    }

    return Response.json({ success: true, message: 'Verification code resent. Please check your email.' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});