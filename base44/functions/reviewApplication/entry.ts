import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (user?.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const { membership_id: membershipRecordId, action } = await req.json();

    if (!membershipRecordId || !['approve', 'deny'].includes(action)) {
      return Response.json({ error: 'Invalid request' }, { status: 400 });
    }

    // Get the membership record
    const memberships = await base44.asServiceRole.entities.Membership.filter({ id: membershipRecordId });
    const membership = memberships[0];
    
    if (!membership) {
      return Response.json({ error: 'Membership not found' }, { status: 404 });
    }

    if (action === 'approve') {
      // Generate a unique membership ID
      const membershipIdCode = 'ACM-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();

      await base44.asServiceRole.entities.Membership.update(membership.id, {
        status: 'active',
        membership_id: membershipIdCode,
        start_date: new Date().toISOString().split('T')[0]
      });

      // Also sync key data to the User entity so dashboard lookups are reliable
      const emailLower = membership.user_email.toLowerCase();
      const allUsers = await base44.asServiceRole.entities.User.list();
      const matchedUser = allUsers.find(u => u.email.toLowerCase() === emailLower);
      if (matchedUser) {
        const userUpdates = {};
        if (membership.username) userUpdates.username = membership.username;
        if (membership.location) userUpdates.location = membership.location;
        if (membership.magical_practice) userUpdates.magical_practice = membership.magical_practice;
        userUpdates.membership_id = membershipIdCode;
        await base44.asServiceRole.entities.User.update(matchedUser.id, userUpdates);
      }

      // Send approval email
      await base44.asServiceRole.integrations.Core.SendEmail({
        to: membership.user_email,
        subject: "Your Membership Has Been Approved!",
        body: `<h2>Welcome to The Adept's College of Magicians!</h2>
<p>Dear ${membership.full_name},</p>
<p>We are pleased to inform you that your membership application has been approved.</p>
<p><strong>Your Membership ID:</strong> ${membershipIdCode}</p>
<p>You can now log in to your dashboard using the email and password you created during your application.</p>
<p>In Service,<br/>The Adept's College of Magicians</p>`
      });

      return Response.json({ success: true, message: 'Application approved', membership_id: membershipIdCode });
    }

    if (action === 'deny') {
      const email = membership.user_email;

      // Send denial email first
      await base44.asServiceRole.integrations.Core.SendEmail({
        to: email,
        subject: "Membership Application Update",
        body: `<p>Dear ${membership.full_name},</p>
<p>Thank you for your interest in The Adept's College of Magicians.</p>
<p>After reviewing your application, we are unable to approve your membership at this time.</p>
<p>If you have questions, please contact us.</p>
<p>In Service,<br/>The Adept's College of Magicians</p>`
      });

      // Delete the membership record
      await base44.asServiceRole.entities.Membership.delete(membership.id);

      return Response.json({ success: true, message: 'Application denied and data deleted' });
    }
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});