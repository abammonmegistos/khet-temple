import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';
import bcrypt from 'npm:bcryptjs@2.4.3';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { username, password } = await req.json();

    if (!username || !password) {
      return Response.json({ error: 'Username and password are required' }, { status: 400 });
    }

    // Look up membership by username (service role - no auth needed for this lookup)
    const memberships = await base44.asServiceRole.entities.Membership.filter({ username });
    if (!memberships || memberships.length === 0) {
      return Response.json({ error: 'Invalid username or password' }, { status: 401 });
    }

    const membership = memberships[0];

    if (!membership.password_set || !membership.password_hash) {
      return Response.json({ error: 'No password set. Please sign in with the Authenticator first to set a password.' }, { status: 401 });
    }

    if (membership.status !== 'active') {
      return Response.json({ error: 'Your membership is not active.' }, { status: 403 });
    }

    const valid = await bcrypt.compare(password, membership.password_hash);
    if (!valid) {
      return Response.json({ error: 'Invalid username or password' }, { status: 401 });
    }

    // Return the email so frontend can redirect to Base44 login with that email
    return Response.json({ success: true, email: membership.user_email });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});