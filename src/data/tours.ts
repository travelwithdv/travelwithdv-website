export interface Tour {
  order: number; slug: string; title: string; route: string; days: number;
  tags: string[]; image: string; intro: string[]; itinerary: [string, string, string][]; includes: string[];
}
const mods = import.meta.glob<{ default: Tour }>('./tours/*.json', { eager: true });
export const tours: Tour[] = Object.values(mods).map((m) => m.default).sort((a, b) => a.order - b.order);
export const ends = (t: Tour) => {
  const p = t.route.split(/, | and /).map((s) => s.replace(/^the /, ''));
  return `${p[0]} to ${p[p.length - 1]}`;
};
