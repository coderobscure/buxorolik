import type { APIRoute } from 'astro';
import { SECTIONS } from '../data/sections';
import { entries } from '../data/content';
import { LANGS, to } from '../i18n';

// Har sahifa to‘rt tilda; har yozuvda boshqa tildagi nusxalari (hreflang) ham ko‘rsatiladi
export const GET: APIRoute = ({ site }) => {
  const today = new Date().toISOString().slice(0, 10);
  const paths: [string, string][] = [
    ['/', '1.0'],
    ...SECTIONS.map((s) => [`/${s.path}/`, '0.9'] as [string, string]),
    ...SECTIONS.flatMap((s) => entries(s.key, 'uz').map((e) => [`/${s.path}/${e.slug}/`, '0.8'] as [string, string])),
    ['/rasmlar/', '0.3'],
  ];
  const abs = (p: string) => new URL(p, site).href;
  const urls = paths.flatMap(([p, pr]) =>
    LANGS.map((l) => `  <url><loc>${abs(to(l, p))}</loc><lastmod>${today}</lastmod><priority>${pr}</priority>${LANGS.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${abs(to(a, p))}"/>`).join('')}</url>`),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
