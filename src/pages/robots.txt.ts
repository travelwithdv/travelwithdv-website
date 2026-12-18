import type { APIRoute } from 'astro';
// Every crawler is welcome. Search and AI crawlers are named so the intent is explicit.
const bots = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Google-Extended', 'Applebot', 'Applebot-Extended'];
const body = [
  '# Travel with DV. A Markdown site map is at https://travelwithdv.com/sitemap.md and an LLM guide at https://travelwithdv.com/llms.txt',
  ...bots.map((b) => `User-agent: ${b}\nAllow: /\n`),
  'User-agent: *\nAllow: /\n',
  'Sitemap: https://travelwithdv.com/sitemap.xml',
  '',
].join('\n');
export const GET: APIRoute = () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
