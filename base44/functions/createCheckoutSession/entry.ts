import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import Stripe from 'npm:stripe';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY'));

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { priceId, tier } = await req.json();

    const origin = req.headers.get('origin') || 'https://your-app-url.com';

    // Try to get user info if logged in, but don't require it
    let userEmail = null;
    try {
      const user = await base44.auth.me();
      userEmail = user?.email || null;
    } catch (e) {
      // User not logged in — that's fine for donations
    }

    const sessionParams = {
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${origin}/Patrons?success=true`,
      cancel_url: `${origin}/Patrons`,
      metadata: {
        tier: tier,
      },
    };

    if (userEmail) {
      sessionParams.client_reference_id = userEmail;
      sessionParams.metadata.user_email = userEmail;
      sessionParams.customer_email = userEmail;
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    return Response.json({ url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});