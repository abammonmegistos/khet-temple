import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import Stripe from 'npm:stripe';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'));

Deno.serve(async (req) => {
  try {
    const signature = req.headers.get('stripe-signature');
    const body = await req.text();
    
    // Note: Add STRIPE_WEBHOOK_SECRET to environment variables when you create the webhook in Stripe
    const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
    
    let event;
    
    if (webhookSecret) {
      // Validate webhook signature if secret is available
      event = await stripe.webhooks.constructEventAsync(body, signature, webhookSecret);
    } else {
      // Parse without validation (for development)
      event = JSON.parse(body);
    }

    // Initialize base44 client with service role for webhook operations
    const base44 = createClientFromRequest(req);

    // Handle successful subscription creation
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      
      if (session.mode === 'subscription') {
        const userEmail = session.metadata.user_email;
        const tier = session.metadata.tier;
        
        // Check if membership already exists
        const existing = await base44.asServiceRole.entities.Membership.filter({
          user_email: userEmail,
          tier: tier,
          status: 'active'
        });

        if (existing.length === 0) {
          // Generate discount codes based on tier
          let discountCode, liveGrimoireCode;
          
          if (tier === 'neophyte') {
            discountCode = 'WASPSH144';
            try {
              const codeResponse = await base44.asServiceRole.functions.invoke('fetchLiveGrimoireCode', {});
              liveGrimoireCode = codeResponse.data?.code;
            } catch (error) {
              console.error('Failed to fetch LiveGrimoire code:', error);
              liveGrimoireCode = `LG-NEO-${Date.now().toString(36).toUpperCase()}`;
            }
          } else if (tier === 'initiate') {
            discountCode = 'DEHARAYUZ416';
            try {
              const codeResponse = await base44.asServiceRole.functions.invoke('fetchLiveGrimoireCode', {});
              liveGrimoireCode = codeResponse.data?.code;
            } catch (error) {
              console.error('Failed to fetch LiveGrimoire code:', error);
              liveGrimoireCode = `LG-INT-${Date.now().toString(36).toUpperCase()}`;
            }
          } else if (tier === 'adeptus') {
            discountCode = 'DEHYDEZ441';
            try {
              const codeResponse = await base44.asServiceRole.functions.invoke('fetchLiveGrimoireCode', {});
              liveGrimoireCode = codeResponse.data?.code;
            } catch (error) {
              console.error('Failed to fetch LiveGrimoire code:', error);
              liveGrimoireCode = `LG-ADP-${Date.now().toString(36).toUpperCase()}`;
            }
          }

          // Create membership
          await base44.asServiceRole.entities.Membership.create({
            user_email: userEmail,
            tier: tier,
            status: 'active',
            start_date: new Date().toISOString().split('T')[0],
            next_billing_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            discount_code: discountCode,
            livegrimoire_code: liveGrimoireCode
          });

          console.log(`Membership created for ${userEmail} - tier: ${tier}`);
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