import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';
import bcrypt from 'npm:bcryptjs@2.4.3';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();
    const { action } = body;

    // ACTION 1: Request a reset code (sent via email)
    if (action === 'request') {
      const { username } = body;
      if (!username) {
        return Response.json({ error: 'Username is required' }, { status: 400 });
      }

      const memberships = await base44.asServiceRole.entities.Membership.filter({ username });
      // Always return success to avoid leaking which usernames exist
      if (!memberships || memberships.length === 0) {
        return Response.json({ success: true });
      }

      const membership = memberships[0];
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      const expires = new Date(Date.now() + 30 * 60 * 1000).toISOString(); // 30 min

      await base44.asServiceRole.entities.Membership.update(membership.id, {
        password_reset_code: code,
        password_reset_expires: expires,
      });

      await base44.asServiceRole.integrations.Core.SendEmail({
        to: membership.user_email,
        subject: 'Temple Khet - Password Reset Code',
        body: `Hello ${membership.full_name || membership.username},\n\nYour password reset code is: ${code}\n\nThis code will expire in 30 minutes.\n\nIf you did not request this, please ignore this email.\n\n— Temple Khet`,
      });

      return Response.json({ success: true });
    }

    // ACTION 2: Confirm reset with code + new password
    if (action === 'confirm') {
      const { username, code, new_password } = body;
      if (!username || !code || !new_password) {
        return Response.json({ error: 'Missing required fields' }, { status: 400 });
      }
      if (new_password.length < 8) {
        return Response.json({ error: 'Password must be at least 8 characters' }, { status: 400 });
      }

      const memberships = await base44.asServiceRole.entities.Membership.filter({ username });
      if (!memberships || memberships.length === 0) {
        return Response.json({ error: 'Invalid code' }, { status: 401 });
      }

      const membership = memberships[0];
      if (!membership.password_reset_code || membership.password_reset_code !== code) {
        return Response.json({ error: 'Invalid code' }, { status: 401 });
      }
      if (!membership.password_reset_expires || new Date(membership.password_reset_expires) < new Date()) {
        return Response.json({ error: 'Code expired' }, { status: 401 });
      }

      const hash = await bcrypt.hash(new_password, 10);
      await base44.asServiceRole.entities.Membership.update(membership.id, {
        password_hash: hash,
        password_set: true,
        password_reset_code: null,
        password_reset_expires: null,
      });

      return Response.json({ success: true });
    }

    return Response.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});