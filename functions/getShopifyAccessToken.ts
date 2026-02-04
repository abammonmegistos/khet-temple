import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();

        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const clientId = "733de3f7d96f009dcb289eaebf53408e";
        const clientSecret = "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";
        const storeDomain = Deno.env.get("SHOPIFY_STORE_DOMAIN");

        if (!storeDomain) {
            return Response.json({ error: 'SHOPIFY_STORE_DOMAIN not set' }, { status: 500 });
        }

        const response = await fetch(`https://${storeDomain}/admin/oauth/access_token`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                client_id: clientId,
                client_secret: clientSecret,
                grant_type: 'client_credentials'
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            return Response.json({ 
                error: 'Failed to get access token',
                details: errorText,
                status: response.status
            }, { status: response.status });
        }

        const data = await response.json();
        return Response.json(data);
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});