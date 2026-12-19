// src/pages/sitemap.xml.ts
import type { APIRoute } from 'astro';
import { getPublishedHistorias, getPublishedNoticias } from '../lib/cms';

export const GET: APIRoute = async ({ site, url }) => {
    const origin = (site ? site.origin : url.origin).replace(/\/$/, '');
    const [historias, noticias] = await Promise.all([
        getPublishedHistorias(),
        getPublishedNoticias(),
    ]);

    const tags = [...new Set(historias.flatMap((h) => h.tags || []))];

    const urls = [
        `${origin}/`,
        `${origin}/relatos`,
        `${origin}/noticias`,
        ...historias.map((h) => `${origin}/historias/${encodeURIComponent(h.slug)}`),
        ...noticias.map((n) => `${origin}/noticias/${encodeURIComponent(n.slug)}`),
        ...tags.map((t) => `${origin}/categorias/${encodeURIComponent(t)}`),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`;

    return new Response(xml, {
        status: 200,
        headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
};
