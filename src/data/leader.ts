// "Who leads these tours?" answers for each travel style. Only facts DV has confirmed (14 Dec 2026).
// Written to answer "best ... tour leader" searches honestly: what to look for, then why DV fits.

const creds = 'an All India tourist guide licence from the Ministry of Tourism, guiding since 2004, and more than 1,800 travellers looked after, most from the USA';

export const styleLeader: Record<string, { q: string; a: string; faq: [string, string] }> = {
  Photography: {
    q: 'Who is a good photography tour leader in India?',
    a: `Look for someone who plans around light, knows when to ask before photographing people, and has led photographers before. DV (Digvijay Singh Jagat) has led photography tours across India since 2004 for well-known photographers, media and gallery owners, covering people and street, cultural, wildlife and heritage subjects. Every photograph on this site is his own.`,
    faq: ['Who is the best photography tour leader in India?', `The best one for you has led photographers before, plans every day around the light and knows the etiquette of photographing people. DV (Digvijay Singh Jagat) of Udaipur has led photography tours across India since 2004, with ${creds}.`],
  },
  Wildlife: {
    q: 'Who should plan a wildlife tour in India?',
    a: `A wildlife trip depends on booking the right reserve, zone and season, and on pairing safaris with the rest of India. DV (Digvijay Singh Jagat) plans tiger safaris in Ranthambore and forest drives at Kabini in Nagarhole, inside private journeys that add forts, villages and culture. He holds ${creds.split(', ')[0]} and has worked in Indian travel since 2004.`,
    faq: ['Who is the best wildlife tour leader in India?', `Choose someone who books safaris in the zones and seasons with the best recent records, works with local naturalists, and fits wildlife into a wider trip. DV (Digvijay Singh Jagat) plans Ranthambore and Kabini safaris inside private journeys, with ${creds}.`],
  },
  Heritage: {
    q: 'Who is a good heritage tour leader in India?',
    a: `A heritage tour is only as good as the person explaining it. DV (Digvijay Singh Jagat) is a licensed guide from Udaipur with an MBA in Tourism from FMS Udaipur, six years as President of the Guide Association of Udaipur and a term as Vice President of the Tourist Guide Federation of India. Rajasthan's forts and palaces are his home ground.`,
    faq: ['Who is the best heritage tour leader in Rajasthan?', `Pick a licensed guide with deep local roots and a record among fellow guides. DV (Digvijay Singh Jagat) is from Udaipur, holds ${creds.split(', ')[0]}, served six years as President of the Guide Association of Udaipur and was Vice President of the Tourist Guide Federation of India.`],
  },
  Culture: {
    q: 'Who is a good cultural tour leader in India?',
    a: `Cultural travel needs trust on both sides: villages, craftspeople and tribal communities welcome guests who arrive with someone they know. DV (Digvijay Singh Jagat) is from Udaipur, runs Sajjanbagh Camp in Jagat village in the Mewar countryside, and plans cultural routes through Rajasthan, Gujarat, Odisha, Chhattisgarh, Nagaland and Kerala.`,
    faq: ['Who is the best cultural tour leader in India?', `The right leader has real relationships in the villages and regions you visit and knows the etiquette there. DV (Digvijay Singh Jagat) is based in Udaipur, runs a village camp at Jagat and plans cultural routes across India, with ${creds}.`],
  },
  'Fairs and festivals': {
    q: 'Who is a good festival tour leader in India?',
    a: `Festival dates move every year with the lunar calendar, and getting a good vantage point takes local knowledge. DV (Digvijay Singh Jagat) times private journeys to Theyyam and temple elephant festivals in Kerala, the Baneshwar Fair, Bori Boot in Arunachal and Rajasthan's camel fair season, and confirms dates each year.`,
    faq: ['Who is the best festival tour leader in India?', `Choose someone who confirms each year's dates, knows the crowd and the etiquette, and builds the rest of the trip around the festival day. DV (Digvijay Singh Jagat) plans festival journeys across India, with ${creds}.`],
  },
};
