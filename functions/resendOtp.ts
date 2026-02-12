import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email } = await req.json();

    if (!email) {
      return Response.json({ error: 'Email is required' }, { status: 400 });
    }

    await base44.auth.resendOtp(email);

    return Response.json({ success: true, message: 'OTP resent. Please check your email.' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});