import type { APIRoute } from 'astro';
import { pages, abs } from '../data/pages';
export const GET: APIRoute = () => {
  const all = pages(); const groups = [...new Set(all.map((p) => p.group))];
  const body = `# Travel with DV: site map\n\nEvery public page, with its Markdown version.\n\n${groups.map((g) => `## ${g}\n\n${all.filter((p) => p.group === g).map((p) => `- [${p.title}](${abs(p.md)}) (web page: ${abs(p.path)}): ${p.summary}`).join('\n')}`).join('\n\n')}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
