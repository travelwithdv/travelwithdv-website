export const site = {
  name: 'Travel with DV',
  email: 'travelwithdv@gmail.com',
  whatsapp: '919982007779',
  phone: '+91 99820 07779',
  tagline: 'Journeys through India, shaped by 22 years on the road',
  description: 'Photography, wildlife, heritage, culture and festival journeys through India, designed and led by Digvijay Singh Jagat (DV), a licensed tour leader from Udaipur with 22 years of experience.',
};

/** Founder facts, as confirmed by DV on 14 December 2026. Never add anything here that DV has not confirmed. */
export const founder = {
  name: 'Digvijay Singh Jagat',
  short: 'DV',
  home: 'Udaipur, Rajasthan',
  photo: 'dv-pangong-portrait.jpg',
  road: [
    ['g-tribal-odisha.jpg', 'Sharing pictures with tribal women in their village'],
    ['g-sadhu.jpg', 'With a sadhu at his ashram'],
    ['g-brokpa.jpg', 'With Brokpa women in their flower headdresses, Ladakh'],
    ['g-herders.jpg', 'Time with herders in the Rajasthan desert'],
    ['g-colonnade.jpg', 'Walking a temple colonnade, camera in hand'],
    ['g-children.jpg', 'With village children, always the first to say hello'],
    ['g-village.jpg', 'On a painted village doorstep'],
    ['g-ladakh.jpg', 'Among the mountains of Ladakh'],
    ['g-taglangla.jpg', 'At Taglang La, one of the highest road passes in Ladakh'],
    ['g-monastery.jpg', 'At a monastery in the Himalaya'],
    ['g-saltpans.jpg', 'Out on the salt pans'],
    ['g-safari.jpg', 'Waiting for the light on a wildlife drive'],
  ] as [string, string][],
  clients: '1,800',
  instagram: 'https://www.instagram.com/dv_digvijay_singh/',
  igHandle: '@dv_digvijay_singh',
  facebook: 'https://www.facebook.com/dv.singhjagat',
  camp: 'https://shadesofudaipur.com/camping-in-udaipur.html',
  hotel: 'https://thejagathotel.com/',
  shades: 'https://shadesofudaipur.com/',
  timeline: [
    ['2002', 'Begins an MBA in Tourism at FMS Udaipur.'],
    ['2004', 'Completes the MBA and starts work as a tour guide.'],
    ['2004 onwards', 'Leads photography tours across cultural, people and street, wildlife and heritage subjects, working with well-known photographers, media and gallery owners and freelance photographers.'],
    ['2012', 'Begins organising, planning, leading and managing tours independently.'],
    ['Later', 'Joins the family business as director of The Jagat Hotel in Udaipur, and starts Sajjanbagh Camp Jagat for trekking and camping.'],
  ] as [string, string][],
  roles: [
    'Founder, Travel with DV',
    'Owner, Sajjanbagh Camp Jagat, Udaipur',
    'Director, The Jagat Hotel, Udaipur',
    'Member of the Shades of Udaipur team',
    'President, Guide Association of Udaipur, for six years',
    'Vice President, Tourist Guide Federation of India',
  ],
};

/** Founder Person schema, shared by the organisation and the About page. */
export const founderSchema = (u: (p: string) => string) => ({
  '@type': 'Person',
  '@id': u('/about/#dv'),
  name: founder.name,
  alternateName: founder.short,
  jobTitle: 'Founder and tour leader',
  description: `${founder.name} (${founder.short}) is a tour leader from Udaipur, India. He has guided since 2004, led photography tours across India, and has looked after more than ${founder.clients} travellers, most of them from the USA.`,
  url: u('/about/'),
  image: u('/photos/dv-portrait.jpg'),
  email: site.email,
  telephone: site.phone,
  sameAs: [founder.instagram, founder.facebook],
  homeLocation: { '@type': 'Place', name: 'Udaipur, Rajasthan, India' },
  nationality: { '@type': 'Country', name: 'India' },
  knowsLanguage: ['English'],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Faculty of Management Studies (FMS), Udaipur' },
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: 'MBA in Tourism', credentialCategory: 'degree', recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Faculty of Management Studies (FMS), Udaipur' } },
    { '@type': 'EducationalOccupationalCredential', name: 'All India tourist guide licence', credentialCategory: 'licence', recognizedBy: { '@type': 'GovernmentOrganization', name: 'Ministry of Tourism, Government of India' } },
  ],
  memberOf: [
    { '@type': 'OrganizationRole', roleName: 'President (six years)', memberOf: { '@type': 'Organization', name: 'Guide Association of Udaipur' } },
    { '@type': 'OrganizationRole', roleName: 'Vice President', memberOf: { '@type': 'Organization', name: 'Tourist Guide Federation of India' } },
    { '@type': 'Organization', name: 'Shades of Udaipur', url: founder.shades },
  ],
  owns: [
    { '@type': 'LodgingBusiness', name: 'Sajjanbagh Camp Jagat', url: founder.camp, address: { '@type': 'PostalAddress', addressLocality: 'Jagat, Udaipur district', addressRegion: 'Rajasthan', addressCountry: 'IN' } },
  ],
  worksFor: [
    { '@id': u('/#organization') },
    { '@type': 'Hotel', name: 'The Jagat Hotel', url: founder.hotel, address: { '@type': 'PostalAddress', addressLocality: 'Udaipur', addressRegion: 'Rajasthan', addressCountry: 'IN' } },
  ],
  knowsAbout: ['Photography tours in India', 'Street and people photography', 'Wildlife safaris', 'Heritage tours of Rajasthan', 'Udaipur', 'Cultural and tribal India', 'Indian festivals', 'Trekking and camping'],
});

export const styles: [string, string][] = [
  ['Photography', 'Sunrise on the ghats, portraits in desert villages and forts at golden hour, with guidance for every skill level.'],
  ['Wildlife', 'Tiger country, with safari timings chosen for quieter zones.'],
  ['Heritage', 'Forts, stepwells and temples at the hours they belong to you.'],
  ['Culture', 'Craft villages, home kitchens and local hosts.'],
  ['Fairs and festivals', 'Pushkar, Holi, Diwali and regional melas, with the right vantage point and the right guide.'],
];

export const gallery: [string, string][] = [
  ['hero.jpg', 'Sunrise on the Ganges, Varanasi'], ['theyyam.jpg', 'Theyyam ritual, Kerala'], ['tiger.jpg', 'Tiger at a waterhole, Ranthambore'],
  ['ladakh.jpg', 'Monks above the Indus valley, Ladakh'], ['elephant.jpg', 'Elephant festival, Kerala'], ['kumbh.jpg', 'Sadhu at the Kumbh Mela'],
  ['rajasthan.jpg', 'Rajasthani portrait'], ['aarti.jpg', 'Evening aarti on the ghats'], ['gujarat-fair.jpg', 'Tribal fair, Gujarat'],
  ['pangong.jpg', 'Pangong Lake, Ladakh'], ['kathakali.jpg', 'Kathakali dancers, Kerala'], ['camel-fair.jpg', 'Camel fair, Rajasthan'],
  ['rann.jpg', 'Salt pans of the Rann of Kutch'], ['thiksey.jpg', 'Thiksey monastery, Ladakh'], ['fishing.jpg', 'Casting nets at dawn'],
];

export const faqs: [string, string][] = [
  ['What is the best time to visit Rajasthan?', 'October to March, when days are clear and mild and the light is soft. Pushkar Camel Fair falls in November.'],
  ['Do I need a professional camera on a photography tour?', 'No. Phone and mirrorless photographers are welcome, and guidance suits every level.'],
  ['How big are the groups?', 'Small enough to move quietly and reach places coaches cannot. Private departures are also available.'],
  ['Can the itinerary be customised?', 'Yes. Every route can be reshaped around your dates, interests, budget and pace.'],
  ['How much does a journey cost?', 'Every journey is priced for your dates, group size and choice of hotels, so DV sends a personal quote with your draft route.'],
  ['When are tiger reserves best visited?', 'Most reserves are open from October to June, and sightings are often best in the hotter, drier months.'],
];

// kept for card fallbacks
export const tints = ['#FF6A00,#2A0E1F', '#E0115F,#2A0E1F', '#0E7C86,#3D1229', '#FFB300,#5A1A3A', '#7B1FA2,#2A0E1F', '#C2185B,#FF6A00'];

export const styleImages: Record<string, string> = {
  Photography: 'kumbh.jpg', Wildlife: 'tiger.jpg', Heritage: 'thiksey.jpg', Culture: 'gavri.jpg', 'Fairs and festivals': 'gujarat-fair.jpg',
};

// [name, photo, line, destination slug]
export const regions: [string, string, string, string][] = [
  ['Rajasthan', 'camel-sunset.jpg', 'Desert forts, camel fairs and tiger country.', 'rajasthan'],
  ['Ladakh', 'pangong.jpg', 'High passes, monasteries and lakes the colour of sky.', 'ladakh'],
  ['Kerala', 'elephant.jpg', 'Temple festivals, Theyyam nights and slow backwaters.', 'kerala'],
  ['Varanasi', 'aarti.jpg', 'Lamps on the river and dawn on the ghats.', 'varanasi'],
  ['Gujarat', 'rann.jpg', 'Salt flats, step wells and tribal fairs.', 'gujarat'],
];

// [when, what, journey slug, photo]
export const seasons: [string, string, string, string][] = [
  ['October to March', 'Rajasthan and the Golden Triangle', 'north-india-varanasi-tigers-rajasthan', 'camel-fair.jpg'],
  ['December to March', 'Theyyam season in North Kerala', 'south-india-theyyam-elephant-festival', 'theyyam.jpg'],
  ['January and February', 'Gujarat and the Baneshwar Fair', 'gujarat-baneshwar-fair', 'gujarat-fair.jpg'],
  ['March to June', 'Tiger reserves at their best', 'private-rajasthan-tiger-country', 'tiger.jpg'],
  ['June to September', 'Ladakh, Spiti and Kashmir', 'spiti-valley-ladakh-kashmir', 'ladakh.jpg'],
];

// Add real traveller words here; the reviews band only shows when at least one has text.
export const reviews: { text: string; name: string; when: string }[] = [
  { text: '', name: 'Patsy', when: '' },
  { text: '', name: 'Rick', when: '' },
];

// Where to centre each photo when it is cropped to a tall shape on phones (x% y%).
export const focus: Record<string, string> = {
  'dv-mural.jpg': '30% 50%',
  'hero.jpg': '34% 50%', 'tiger.jpg': '76% 50%', 'aarti.jpg': '74% 40%', 'ladakh.jpg': '58% 50%',
  'camel-sunset.jpg': '34% 60%', 'camel-fair.jpg': '78% 50%', 'fishing.jpg': '42% 50%', 'kathakali.jpg': '35% 40%',
  'moustache.jpg': '45% 50%', 'kumbh.jpg': '30% 40%', 'rann.jpg': '42% 50%', 'tribal.jpg': '45% 45%', 'o-market-women-beads.jpg': '50% 30%', 'n-elder-spear.jpg': '45% 35%', 'n-three-elders.jpg': '50% 35%', 'h-kochi-nets.jpg': '45% 40%',
  'theyyam.jpg': '50% 30%', 'kashmir.jpg': '50% 30%',
};
export const focusOf = (f: string) => focus[f] ?? '50% 50%';
export const waLink = (text = '') => `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Organisation and founder, shared across every page. Only facts confirmed by DV belong here. */
export const org = (base?: URL) => {
  const u = (p: string) => (base ? new URL(p, base).href : p);
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': u('/#organization'),
    name: site.name,
    url: u('/'),
    logo: u('/favicon.svg'),
    image: u('/photos/hero.jpg'),
    description: site.description,
    email: site.email,
    telephone: site.phone,
    areaServed: { '@type': 'Country', name: 'India' },
    knowsAbout: ['Photography tours in India', 'Wildlife and tiger safaris', 'Heritage tours of Rajasthan', 'Cultural and tribal tours', 'Indian fairs and festivals'],
    founder: founderSchema(u),
    address: { '@type': 'PostalAddress', addressLocality: 'Udaipur', addressRegion: 'Rajasthan', addressCountry: 'IN' },
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: site.email, telephone: site.phone, availableLanguage: ['English'] },
  };
};
