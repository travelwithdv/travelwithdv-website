import type { APIRoute } from 'astro';
import { pages, abs } from '../data/pages';
export const GET: APIRoute = () => {
  const urls = pages().map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${p.lastmod}</lastmod></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<!-- Travel with DV. A Markdown map of these pages is at ${abs('/sitemap.md')} and a guide for language models at ${abs('/llms.txt')}. -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
