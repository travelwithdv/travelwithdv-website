export interface Tour {
  order: number; slug: string; title: string; seoTitle: string; h1: string; keyword: string; description: string; updated: string; route: string; days: number; bestTime: string;
  tags: string[]; image: string; intro: string[]; itinerary: [string, string, string][]; includes: string[];
}
const mods = import.meta.glob<{ default: Tour }>('./tours/*.json', { eager: true });
export const tours: Tour[] = Object.values(mods).map((m) => m.default).sort((a, b) => a.order - b.order);
export const stopsOf = (t: Tour) => t.route.split(/, | and /).map((s) => s.replace(/^the /, ''));
export const ends = (t: Tour) => {
  const p = stopsOf(t);
  return `${p[0]} to ${p[p.length - 1]}`;
};
export const tourBySlug = (slug: string) => tours.find((t) => t.slug === slug);

const high = (t: Tour) => /Leh|Ladakh|Spiti|Kaza|Zoji/.test(t.route);

/** Questions travellers actually ask about a route, answered from the route's own facts. */
export const tourFaqs = (t: Tour): [string, string][] => {
  const q: [string, string][] = [
    [`When is the best time to take the ${t.title} journey?`, t.bestTime],
    [`How long is the ${t.title} journey, and can it be changed?`, `As shown it runs for ${t.days} days, from ${ends(t)}. Every departure is private, so the route can be shortened, slowed down with rest days, or reshaped around places you care about. DV will suggest what works with your dates.`],
    ['How much does it cost?', `The price depends on your dates, the number of travellers and the hotels you prefer, so DV sends a personal quote with your draft route rather than a fixed brochure price. Tell us your budget and the quote will be built around it.`],
    ['What is included?', `${t.includes.join('; ')}. International flights, visas, travel insurance and personal expenses are usually not included.`],
    ['Who plans and looks after the journey?', `DV (Digvijay Singh Jagat), a tour leader from Udaipur with an All India guide licence from the Ministry of Tourism, designs every route personally and stays your single point of contact before and during the trip, on email and WhatsApp. On the ground you travel with a private driver and licensed local guides at the major sites. If you would like DV to lead your group in person, mention it when you enquire.`],
  ];
  if (t.tags.includes('Photography')) q.push(['Is this journey good for photographers?', `Yes. Days are planned around the light, with early starts for sunrise and time on location rather than rushed photo stops. It suits phone, mirrorless and professional photographers, and DV can share advice on lenses, permissions and etiquette for photographing people.`]);
  else q.push(['Can the journey be adapted for photography?', `Yes. Timings can be moved to catch early and late light, and extra time can be added at the most photogenic stops. Just say so when you enquire.`]);
  if (high(t)) q.push(['Do I need to worry about high altitude?', `Parts of this route are above 3,500 metres (about 11,500 feet). The itinerary allows time to acclimatise on arrival, and the car carries emergency oxygen. Please check with your doctor before travelling if you have heart, lung or blood pressure conditions.`]);
  if (t.tags.includes('Wildlife')) q.push(['How likely am I to see a tiger?', `Sightings can never be guaranteed in a wild reserve, but safaris are booked in the zones and seasons with the best recent records, and more drives mean better odds. Your naturalist will also show you the forest's birds, deer, leopards and crocodiles.`]);
  q.push(['Can I travel from outside India and still book easily?', `Yes. You can plan everything by email or WhatsApp from anywhere in the world, DV can suggest the best international arrival city for the route, and many nationalities can apply for an Indian e-Visa online before travelling.`]);
  return q;
};

/** A 40-60 word direct answer for the top of a journey page: what, where, how long, when, who. */
export const summaryOf = (t: Tour) => {
  const s = stopsOf(t);
  const mid = s.slice(1, -1);
  const pick = mid.length > 4 ? [mid[0], mid[Math.floor(mid.length / 3)], mid[Math.floor((2 * mid.length) / 3)], mid[mid.length - 1]] : mid;
  const via = pick.length > 1 ? `${pick.slice(0, -1).join(', ')} and ${pick[pick.length - 1]}` : pick.join('');
  const when = t.bestTime.split('. ')[0].replace(/\.$/, '');
  const kw = t.keyword;
  return `This ${t.days}-day private ${kw} runs from ${s[0]} to ${s[s.length - 1]}${via ? `, by way of ${via}` : ''}. Best time to go: ${when}. DV (Digvijay Singh Jagat), a licensed tour leader from Udaipur, plans every day and quotes the price for your dates.`;
};
