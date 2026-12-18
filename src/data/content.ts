import type { MarkdownInstance } from 'astro';

export type QA = [string, string];
export interface StyleFm { slug: string; tag: string; title: string; seoTitle: string; description: string; kicker: string; image: string; faqs: QA[] }
export interface DestFm { slug: string; title: string; seoTitle: string; h1?: string; description: string; kicker: string; image: string; match: string; bestTime: string; faqs: QA[] }
export interface PostFm { slug: string; title: string; description: string; date: string | Date; image: string; tags: string[]; related: string[] }

const load = <T extends Record<string, any>>(mods: Record<string, MarkdownInstance<T>>) => Object.values(mods);

export const styles = load(import.meta.glob<MarkdownInstance<StyleFm>>('../content/styles/*.md', { eager: true }))
  .sort((a, b) => ['Photography', 'Wildlife', 'Heritage', 'Culture', 'Fairs and festivals'].indexOf(a.frontmatter.tag) - ['Photography', 'Wildlife', 'Heritage', 'Culture', 'Fairs and festivals'].indexOf(b.frontmatter.tag));
export const destinations = load(import.meta.glob<MarkdownInstance<DestFm>>('../content/destinations/*.md', { eager: true }))
  .sort((a, b) => ['rajasthan', 'udaipur', 'ladakh', 'kerala', 'varanasi', 'gujarat'].indexOf(a.frontmatter.slug) - ['rajasthan', 'udaipur', 'ladakh', 'kerala', 'varanasi', 'gujarat'].indexOf(b.frontmatter.slug));
export const posts = load(import.meta.glob<MarkdownInstance<PostFm>>('../content/journal/*.md', { eager: true }))
  .sort((a, b) => +new Date(b.frontmatter.date) - +new Date(a.frontmatter.date) || a.frontmatter.title.localeCompare(b.frontmatter.title));

export const styleUrl = (slug: string) => `/${slug}/`;
export const destUrl = (slug: string) => `/destinations/${slug}/`;
export const postUrl = (slug: string) => `/journal/${slug}/`;
export const styleForTag = (tag: string) => styles.find((s) => s.frontmatter.tag === tag);
export const isoDate = (d: string | Date) => new Date(d).toISOString().slice(0, 10);
export const niceDate = (d: string | Date) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
