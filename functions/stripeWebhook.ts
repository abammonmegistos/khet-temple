import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import Stripe from 'npm:stripe';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'), {
  apiVersion: '2023-10-16',
});

Deno.serve(async (req) => {
  const signature = req.headers.get('stripe-signature');
  const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
  
  try {
    const body = await req.text();
    const base44 = createClientFromRequest(req);
    
    // Verify webhook signature if secret is set
    let event;
    if (webhookSecret) {
      event = await stripe.webhooks.constructEventAsync(
        body,
        signature,
        webhookSecret
      );
    } else {
      // For testing without webhook secret
      event = JSON.parse(body);
    }

    // Handle successful subscription payment
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      
      if (session.mode === 'subscription') {
        const userEmail = session.client_reference_id || session.metadata.user_email;
        const tier = session.metadata.tier;

        // Generate discount code based on tier
        const discountCodes = {
          neophyte: 'NEOPHYTE10',
          adeptus: 'ADEPTUS15',
          magus: 'MAGUS20'
        };

        // Check if membership already exists
        const existing = await base44.asServiceRole.entities.Membership.filter({
          user_email: userEmail,
          tier: tier
        });

        if (existing.length === 0) {
          // Create new membership
          await base44.asServiceRole.entities.Membership.create({
            user_email: userEmail,
            tier: tier,
            status: 'active',
            start_date: new Date().toISOString().split('T')[0],
            next_billing_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            discount_code: discountCodes[tier] || '',
            livegrimoire_code: tier === 'neophyte' ? `LG-${Date.now().toString(36).toUpperCase()}` : ''
          });
        } else {
          // Update existing membership to active
          await base44.asServiceRole.entities.Membership.update(existing[0].id, {
            status: 'active',
            next_billing_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          });
        }
      }
    }

    // Handle subscription cancellation
    if (event.type === 'customer.subscription.deleted') {
      const subscription = event.data.object;
      const userEmail = subscription.metadata?.user_email;
      
      if (userEmail) {
        const memberships = await base44.asServiceRole.entities.Membership.filter({
          user_email: userEmail,
          status: 'active'
        });
        
        for (const membership of memberships) {
          await base44.asServiceRole.entities.Membership.update(membership.id, {
            status: 'cancelled'
          });
        }
      }
    }

    return Response.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return Response.json({ error: error.message }, { status: 400 });
  }
});