import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();

        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        let shopifyDomain = Deno.env.get("SHOPIFY_STORE_DOMAIN");
        const accessToken = Deno.env.get("SHOPIFY_ACCESS_TOKEN");

        if (!shopifyDomain || !accessToken) {
            return Response.json({ error: 'Shopify credentials not configured' }, { status: 500 });
        }

        // Clean the domain - remove any protocol and trailing slashes
        shopifyDomain = shopifyDomain.replace(/^https?:\/\//, '').replace(/\/$/, '');

        const response = await fetch(`https://${shopifyDomain}/admin/api/2024-10/products.json`, {
            headers: {
                'X-Shopify-Access-Token': accessToken,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            const errorText = await response.text();
            return Response.json({ 
                error: 'Failed to fetch products from Shopify',
                details: errorText 
            }, { status: response.status });
        }

        const data = await response.json();
        
        // Transform Shopify products to a cleaner format
        const products = data.products.map(product => ({
            id: product.id,
            title: product.title,
            description: product.body_html,
            price: product.variants[0]?.price || '0',
            compareAtPrice: product.variants[0]?.compare_at_price,
            image: product.images[0]?.src || null,
            vendor: product.vendor,
            productType: product.product_type,
            tags: product.tags.split(', '),
            handle: product.handle,
            shopifyUrl: `https://${shopifyDomain.replace('.myshopify.com', '')}.myshopify.com/products/${product.handle}`
        }));

        return Response.json({ products });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});