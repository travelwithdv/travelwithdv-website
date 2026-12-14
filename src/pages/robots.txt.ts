import type { APIRoute } from 'astro';
export const GET: APIRoute = () => new Response(`# Travel with DV. A Markdown site map is at https://travelwithdv.com/sitemap.md and an LLM guide at https://travelwithdv.com/llms.txt\nUser-agent: *\nAllow: /\n\nSitemap: https://travelwithdv.com/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
