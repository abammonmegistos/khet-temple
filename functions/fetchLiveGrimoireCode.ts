import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();

        if (!user || user.role !== 'admin') {
            return Response.json({ error: 'Unauthorized' }, { status: 403 });
        }

        const apiUrl = Deno.env.get('LIVEGRIMOIRE_API_URL');
        const apiKey = Deno.env.get('LIVEGRIMOIRE_API_KEY');

        if (!apiUrl || !apiKey) {
            return Response.json({ error: 'LiveGrimoire API not configured' }, { status: 500 });
        }

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const error = await response.text();
            return Response.json({ error: `Failed to fetch code: ${error}` }, { status: response.status });
        }

        const data = await response.json();
        return Response.json({ code: data.code || data.promo_code || data });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});