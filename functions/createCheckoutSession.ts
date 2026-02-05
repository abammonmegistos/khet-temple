import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import Stripe from 'npm:stripe';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'), {
  apiVersion: '2023-10-16',
});

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { tier } = await req.json();

    // Price IDs for each tier
    const priceIds = {
      neophyte: 'price_1SxL2gAPg4rWQXKATbywkv86', // $10/month
      adeptus: 'price_ADEPTUS_ID_HERE', // $25/month - replace with actual
      magus: 'price_MAGUS_ID_HERE', // $50/month - replace with actual
    };

    if (!priceIds[tier]) {
      return Response.json({ error: 'Invalid tier' }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceIds[tier],
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${req.headers.get('origin')}/MemberDashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get('origin')}/Patrons`,
      client_reference_id: user.email,
      metadata: {
        user_email: user.email,
        tier: tier,
      },
    });

    return Response.json({ url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});