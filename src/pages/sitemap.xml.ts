import type { APIRoute } from 'astro';
import { HISTORICAL_NEWS_SLUGS, ROUTE_PAIRS, SITE_URL } from '../data/site';

export const prerender = true;

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);

  const pairEntries = Object.values(ROUTE_PAIRS).flatMap((pair) => {
    const esUrl = new URL(pair.es, SITE_URL).toString();
    const enUrl = new URL(pair.en, SITE_URL).toString();

    return [esUrl, enUrl].map((loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="es" href="${esUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </url>`);
  });

  const newsEntries = HISTORICAL_NEWS_SLUGS.map((slug) => {
    const loc = new URL(slug, SITE_URL).toString();
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pairEntries, ...newsEntries].join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
