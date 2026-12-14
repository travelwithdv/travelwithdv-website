import type { APIRoute } from 'astro';
import { pages } from '../data/pages';
export function getStaticPaths() {
  return pages().map((p) => ({ params: { path: p.md.slice(1, -3) }, props: { body: p.markdown() } }));
}
export const GET: APIRoute = ({ props }) => new Response(props.body as string, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
