import type { APIRoute } from 'astro';

// robots.txt generado en el build: respeta la ruta base (p. ej. /prueba)
// y apunta al sitemap con URL https absoluta.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const origin = site ?? new URL('https://viman.cl');
  const sitemap = new URL(`${base}/sitemap-index.xml`, origin);
  sitemap.protocol = 'https:';

  const body = [
    'User-agent: *',
    'Allow: /',
    `Disallow: ${base}/diagnostico/`,
    '',
    `Sitemap: ${sitemap.href}`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
