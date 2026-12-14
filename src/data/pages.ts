// One list of every public page, with its Markdown twin. Used by the XML sitemap, sitemap.md, llms.txt and the .md endpoints.
import { site, faqs as homeFaqs } from './site';
import { tours, ends, stopsOf, tourFaqs } from './tours';
import { styles, destinations, posts, isoDate } from './content';
import { faqGroups } from './faqs';

export interface PageEntry { path: string; md: string; title: string; summary: string; group: string; markdown: () => string; lastmod?: string }

const ORIGIN = 'https://travelwithdv.com';
const abs = (p: string) => ORIGIN + p;
const faqMd = (items: [string, string][]) => items.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n');
const contact = `## Plan your journey\n\nEmail ${site.email} or message DV on WhatsApp at ${site.phone} (https://wa.me/${site.whatsapp}). Enquiry form: ${abs('/contact/')}`;
const strip = (raw: string) => raw.replace(/^---[\s\S]*?---\n/, '').trim();
const BUILT = new Date().toISOString().slice(0, 10);

export const pages = (): PageEntry[] => {
  const list: PageEntry[] = [];
  list.push({ path: '/', md: '/index.md', title: `${site.name}: private photography, heritage, wildlife and cultural tours in India`, summary: 'Home page: who DV is, destinations, travel styles and all journeys.', group: 'Start here', markdown: () =>
    `# ${site.name}\n\n${site.description}\n\nPrivate journeys through India, designed by DV, a tour leader and travel photographer with more than 22 years of experience booking, organising and leading trips across the country. Every journey is private and can be reshaped around your dates, interests and pace. Prices are quoted on request.\n\n## Travel styles\n\n${styles.map((s) => `- [${s.frontmatter.title}](${abs(`/${s.frontmatter.slug}.md`)}): ${s.frontmatter.description}`).join('\n')}\n\n## Destinations\n\n${destinations.map((d) => `- [${d.frontmatter.title}](${abs(`/destinations/${d.frontmatter.slug}.md`)}): ${d.frontmatter.description}`).join('\n')}\n\n## Journeys\n\n${tours.map((t) => `- [${t.title}](${abs(`/journeys/${t.slug}.md`)}): ${t.days} days, ${ends(t)}.`).join('\n')}\n\n## Questions\n\n${faqMd(homeFaqs)}\n\n${contact}\n` });
  list.push({ path: '/about/', md: '/about.md', title: 'About DV, tour leader and travel photographer in India', summary: 'Founder profile: experience, approach and how to contact DV.', group: 'Start here', markdown: () =>
    `# About DV, tour leader and travel photographer\n\nDV is the founder of ${site.name}. For more than twenty-two years DV has booked, organised, managed and led journeys across India, building a network of drivers, guides, naturalists and hosts who have worked together for years.\n\nDV is also a travel photographer: every photograph on travelwithdv.com was taken by DV, from the Kumbh Mela and Theyyam to Ladakh and Ranthambore. Journeys are therefore planned around the light, and suit photographers of every level.\n\n## How DV works\n\n- One accountable person from first message to final goodbye, on email or WhatsApp.\n- Every route designed personally, with no templates.\n- Licensed local guides at major sites, naturalists in reserves and specialist guides in tribal regions.\n- Respect for the places, people and ceremonies visited.\n\n## Specialities\n\nPhotography, wildlife, heritage, cultural and festival journeys, with particular depth in ${destinations.map((d) => d.frontmatter.title).join(', ')}.\n\n${contact}\n` });
  list.push({ path: '/journeys/', md: '/journeys.md', title: 'All journeys', summary: `${tours.length} detailed private itineraries.`, group: 'Journeys', markdown: () =>
    `# Journeys\n\nEvery itinerary began as a real journey for real travellers. All are private and can be reshaped.\n\n${tours.map((t) => `## [${t.title}](${abs(`/journeys/${t.slug}.md`)})\n\n${t.days} days, ${ends(t)}. Style: ${t.tags.join(', ')}. Best time: ${t.bestTime}\n\n${t.intro[0]}`).join('\n\n')}\n\n${contact}\n` });
  for (const t of tours) list.push({ path: `/journeys/${t.slug}/`, md: `/journeys/${t.slug}.md`, title: `${t.title}: ${t.days}-day private journey`, summary: `${ends(t)}, ${t.tags.join(', ')}.`, group: 'Journeys', markdown: () =>
    `# ${t.title}\n\n${t.days}-day private journey, ${ends(t)}. Style: ${t.tags.join(', ')}. Price on request.\n\n${t.intro.join('\n\n')}\n\n## At a glance\n\n- Length: ${t.days} days, ${stopsOf(t).length} places\n- Route: ${t.route}\n- Best time: ${t.bestTime}\n- Price: on request, quoted for your dates, group size and hotels\n\n## Day by day\n\n${t.itinerary.map(([d, p, x]) => `### Day ${d}: ${p}\n\n${x}`).join('\n\n')}\n\n## Usually included\n\n${t.includes.map((x) => `- ${x}`).join('\n')}\n\n## Questions about this journey\n\n${faqMd(tourFaqs(t))}\n\n${contact}\n` });
  for (const s of styles) { const f = s.frontmatter; const ts = tours.filter((t) => t.tags.includes(f.tag)); list.push({ path: `/${f.slug}/`, md: `/${f.slug}.md`, title: f.title, summary: f.description, group: 'Travel styles', markdown: () =>
    `# ${f.title}\n\n${f.description}\n\n${strip(s.rawContent())}\n\n## Journeys\n\n${ts.map((t) => `- [${t.title}](${abs(`/journeys/${t.slug}.md`)}): ${t.days} days, ${ends(t)}.`).join('\n')}\n\n## Questions\n\n${faqMd(f.faqs)}\n\n${contact}\n` }); }
  list.push({ path: '/destinations/', md: '/destinations.md', title: 'Destinations', summary: 'Travel guides to the regions DV knows best.', group: 'Destinations', markdown: () =>
    `# Destinations\n\n${destinations.map((d) => `- [${d.frontmatter.title}](${abs(`/destinations/${d.frontmatter.slug}.md`)}): ${d.frontmatter.description}`).join('\n')}\n` });
  for (const d of destinations) { const f = d.frontmatter; const re = new RegExp(f.match); const ts = tours.filter((t) => re.test(t.route)); list.push({ path: `/destinations/${f.slug}/`, md: `/destinations/${f.slug}.md`, title: `${f.title} travel guide`, summary: f.description, group: 'Destinations', markdown: () =>
    `# ${f.title}\n\n${f.description}\n\nBest time to visit: ${f.bestTime}\n\n${strip(d.rawContent())}\n\n## Journeys that include ${f.title}\n\n${ts.map((t) => `- [${t.title}](${abs(`/journeys/${t.slug}.md`)}): ${t.days} days.`).join('\n')}\n\n## Questions\n\n${faqMd(f.faqs)}\n\n${contact}\n` }); }
  list.push({ path: '/journal/', md: '/journal.md', title: 'Journal', summary: 'Practical guides to travelling and photographing India.', group: 'Journal', markdown: () =>
    `# Journal\n\n${posts.map((p) => `- [${p.frontmatter.title}](${abs(`/journal/${p.frontmatter.slug}.md`)}) (${isoDate(p.frontmatter.date)}): ${p.frontmatter.description}`).join('\n')}\n` });
  for (const p of posts) { const f = p.frontmatter; list.push({ path: `/journal/${f.slug}/`, md: `/journal/${f.slug}.md`, title: f.title, summary: f.description, group: 'Journal', lastmod: isoDate(f.date), markdown: () =>
    `# ${f.title}\n\nBy DV, ${isoDate(f.date)}.\n\n${strip(p.rawContent())}\n\n${contact}\n` }); }
  list.push({ path: '/faq/', md: '/faq.md', title: 'India travel questions, answered', summary: 'Planning, visas, safety, health, packing and photography.', group: 'Start here', markdown: () =>
    `# Questions, answered\n\n${faqGroups.map((g) => `## ${g.title}\n\n${faqMd(g.items)}`).join('\n\n')}\n\n${contact}\n` });
  list.push({ path: '/contact/', md: '/contact.md', title: 'Contact DV', summary: 'Email, WhatsApp and enquiry form.', group: 'Start here', markdown: () => `# Contact DV\n\n${contact}\n` });
  return list.map((e) => ({ lastmod: BUILT, ...e }));
};
export { ORIGIN, abs };
