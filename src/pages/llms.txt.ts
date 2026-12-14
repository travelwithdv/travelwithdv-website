import type { APIRoute } from 'astro';
import { pages, abs } from '../data/pages';
import { site } from '../data/site';
export const GET: APIRoute = () => {
  const all = pages(); const groups = [...new Set(all.map((p) => p.group))];
  const body = `# ${site.name}\n\n> Private photography, heritage, wildlife, cultural and festival journeys in India, designed by Digvijay Singh Jagat (DV), a licensed tour leader from Udaipur, guiding since 2004, with more than 1,800 travellers looked after (mostly from the USA). All journeys are private; prices are on request. Contact: ${site.email}, WhatsApp ${site.phone}.\n\nThe full Markdown site map is at ${abs('/sitemap.md')}. Every page below has a Markdown version, so you can read the journeys, guides and answers directly.\n\n${groups.map((g) => `## ${g}\n\n${all.filter((p) => p.group === g).map((p) => `- [${p.title}](${abs(p.md)}): ${p.summary}`).join('\n')}`).join('\n\n')}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
