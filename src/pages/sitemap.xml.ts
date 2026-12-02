import type { APIRoute } from 'astro';
import { davrlar } from '../data/tarix';
import { yodgorliklar } from '../data/yodgorliklar';
import { allomalar } from '../data/allomalar';
import { hunarlar } from '../data/hunarlar';
import { bugun } from '../data/bugun';

export const GET: APIRoute = ({ site }) => {
  const today = new Date().toISOString().slice(0, 10);
  // [manzil, ahamiyati]
  const pages: [string, string][] = [
    ['/', '1.0'],
    ...['/tarix/', '/yodgorliklar/', '/allomalar/', '/hunar/', '/bugun/'].map((p) => [p, '0.9'] as [string, string]),
    ...davrlar.map((d) => [`/tarix/${d.slug}/`, '0.8'] as [string, string]),
    ...yodgorliklar.map((e) => [`/yodgorliklar/${e.slug}/`, '0.8'] as [string, string]),
    ...allomalar.map((e) => [`/allomalar/${e.slug}/`, '0.8'] as [string, string]),
    ...hunarlar.map((e) => [`/hunar/${e.slug}/`, '0.7'] as [string, string]),
    ...bugun.map((e) => [`/bugun/${e.slug}/`, '0.7'] as [string, string]),
    ['/rasmlar/', '0.3'],
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map(([p, pr]) => `  <url><loc>${new URL(p, site)}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
