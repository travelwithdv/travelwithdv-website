// Guides for Ladakh and Spiti, Kerala, Varanasi and Gujarat. Original copy.
// Only general, verifiable facts: no fees, hours, prices or fixed festival dates.
// Distances, altitudes and drive times are approximate and say so.
import type { Guide, GuideSet } from './udaipur-guide';

const g = (x: Omit<Guide, 'kind'>): Guide => ({ kind: 'guide', ...x });
const pl = (x: Omit<Guide, 'kind'>): Guide => ({ kind: 'place', ...x });
const wild: [string, string] = ['Wildlife tours in India', '/wildlife-tours-india/'];
const photo: [string, string] = ['Photography tours in India', '/photography-tours-india/'];
const culture: [string, string] = ['Cultural tours in India', '/cultural-tours-india/'];
const heritage: [string, string] = ['Heritage tours in India', '/heritage-tours-india/'];
const fest: [string, string] = ['Festival tours in India', '/festival-tours-india/'];
const journeys: [string, string] = ['All journeys', '/journeys/'];

// ================================================================ Ladakh and Spiti
const L = '/destinations/ladakh/';
const l = (s: string) => `${L}${s}/`;

const ladakhPlaces: Guide[] = [
  pl({
    slug: 'leh', category: 'Leh and around', where: 'Leh', geo: [34.1526, 77.5771], journeys: 'Leh',
    name: 'Leh',
    title: 'Leh travel guide: the old town, palace and first days',
    seoTitle: 'Leh Travel Guide: Old Town, Palace and Acclimatising',
    description: 'Leh travel guide from a tour leader who leads Ladakh journeys: the old town, Leh Palace, Shanti Stupa, nearby monasteries and how to spend your first days.',
    kicker: 'Capital of Ladakh', image: 'ladakh.jpg',
    sub: 'A high desert town of mud-brick houses, prayer flags and a palace on the ridge.',
    answer: ['How many days should I spend in Leh?', 'Plan at least three nights in Leh before going higher. Leh sits at about 3,500 m, and the first two days should be gentle: short walks in the old town, Leh Palace and Shanti Stupa. Then visit the monasteries of the Indus valley before heading to Nubra or Pangong.'],
    facts: [['Altitude', 'About 3,500 m'], ['Days needed', '3 nights at the start, plus day trips'], ['Getting there', 'Flights from Delhi and other cities; roads open in summer'], ['Best time', 'June to September'], ['First rule', 'Rest on arrival day'], ['Nearby', 'Thiksey, Hemis, Shey, Stok']],
    sections: [
      { h: 'What to see', list: [
        ['Leh Palace', 'A nine-storey 17th-century palace built under King Sengge Namgyal, looking down over the old town.'],
        ['The old town', 'Lanes of mud-brick houses below the palace, some carefully restored.'],
        ['Shanti Stupa', 'A white stupa above town, completed in 1991, with views across the valley at sunset.'],
        ['The main bazaar', 'Apricots, pashmina, prayer flags, and Ladakhi butter tea.'],
      ] },
      { h: 'Acclimatising well', p: ['Altitude affects everyone differently, and fitness is no protection. Rest completely on the day you fly in, drink plenty of water, avoid alcohol for the first days, and climb slowly. Headache, poor sleep and breathlessness are common at first; worsening symptoms mean going no higher and seeing a doctor.'] },
    ],
    tip: 'Keep the palace and Shanti Stupa for day two or three. The climb up the steps is the first real test of how you are adjusting.',
    faqs: [
      ['What is the altitude of Leh?', 'About 3,500 metres above sea level.'],
      ['How do I reach Leh?', 'By air from Delhi and other Indian cities, year round, or by road from Manali or Srinagar when the passes are open, usually in summer.'],
      ['Do I need a permit for Leh?', 'Not for Leh town. Permits are needed for areas such as Nubra, Pangong and Dah Hanu; see the permits guide.'],
    ],
    related: [['Altitude and permits in Ladakh', l('altitude-and-permits')], ['Monasteries of Ladakh', l('monasteries')], ['Ladakh photography and altitude', '/journal/ladakh-photography-and-altitude/'], photo],
  }),
  pl({
    slug: 'monasteries', category: 'Leh and around', where: 'Ladakh', geo: [33.9196, 77.6667], journeys: 'Leh|Alchi|Lamayuru',
    name: 'Monasteries of Ladakh',
    title: 'Monasteries of Ladakh: Thiksey, Hemis, Alchi, Lamayuru',
    seoTitle: 'Monasteries of Ladakh: Thiksey, Hemis, Alchi, Lamayuru',
    description: 'A guide to the great Buddhist monasteries of Ladakh: Thiksey, Hemis, Alchi, Lamayuru, Diskit and more, with tips for morning prayers and festivals.',
    kicker: 'Gompas of the Indus', image: 'thiksey.jpg',
    sub: 'Hilltop gompas, morning prayers and painted halls along the Indus valley.',
    answer: ['Which monasteries should I visit in Ladakh?', 'Thiksey for morning prayers and its hilltop setting, Hemis for its size and summer festival, Alchi for 11th-century wall paintings, and Lamayuru for its eroded “moonland” setting. Diskit, in Nubra, has a giant Maitreya statue. Three or four, well chosen, are better than a rushed dozen.'],
    facts: [['Near Leh', 'Thiksey, Hemis, Shey, Stakna, Stok'], ['West of Leh', 'Alchi, Likir, Lamayuru'], ['In Nubra', 'Diskit'], ['Best time', 'Early morning for prayers'], ['Etiquette', 'Walk clockwise; ask before photographing'], ['Festivals', 'Hemis, usually June or July']],
    sections: [
      { h: 'The essential monasteries', list: [
        ['Thiksey', 'A tiered monastery climbing a hill above the Indus, often compared to Lhasa’s Potala. Arrive at dawn for the morning puja.'],
        ['Hemis', 'Ladakh’s largest and richest monastery, founded in the 17th century, hidden in a side valley. Its masked-dance festival falls in summer by the Tibetan calendar.'],
        ['Alchi', 'A small group of temples with 11th-century paintings of extraordinary detail. No photography inside.'],
        ['Lamayuru', 'One of the oldest sites in Ladakh, above a valley of eroded clay known as Moonland.'],
        ['Diskit', 'The main monastery of Nubra, with a large Maitreya Buddha statue facing down the valley.'],
      ] },
      { h: 'Visiting respectfully', p: ['Walk clockwise around stupas and prayer wheels, remove shoes and hats in prayer halls, do not use flash, and ask before photographing monks. A small offering is welcome.'] },
    ],
    tip: 'Stay quiet in the back of the hall during morning prayers and keep the camera down for the first ten minutes. You will be welcomed far more warmly.',
    faqs: [
      ['What time are morning prayers at Thiksey?', 'Early, around sunrise. Times vary with the season, so check locally the evening before.'],
      ['When is the Hemis festival?', 'Usually in June or July, on dates set by the Tibetan lunar calendar.'],
      ['Can I photograph inside Ladakh monasteries?', 'Rules vary. Many halls forbid photography or flash; Alchi forbids it entirely. Always ask.'],
    ],
    related: [['Leh', l('leh')], ['Nubra Valley', l('nubra-valley')], culture, photo],
  }),
  pl({
    slug: 'nubra-valley', category: 'Valleys and lakes', where: 'Nubra', geo: [34.6, 77.6], journeys: 'Nubra|Turtuk',
    name: 'Nubra Valley',
    title: 'Nubra Valley: dunes, Diskit and Turtuk',
    seoTitle: 'Nubra Valley Guide: Khardung La, Diskit, Hunder, Turtuk',
    description: 'Nubra Valley guide: crossing Khardung La, Diskit monastery, the Hunder dunes and Bactrian camels, and the Balti village of Turtuk, with permits and timing.',
    kicker: 'Over the high pass', image: 'g-taglangla.jpg',
    sub: 'Sand dunes, double-humped camels and apricot villages beyond one of the world’s highest roads.',
    answer: ['Is Nubra Valley worth visiting?', 'Yes. Reached over Khardung La, one of the highest motorable passes in the world, Nubra is a broad valley of sand dunes, villages and orchards. See Diskit monastery, the Bactrian camels at Hunder and, near the border, the Balti village of Turtuk. Allow at least two nights.'],
    facts: [['Route from Leh', 'Over Khardung La'], ['Drive', 'About 5 to 6 hours from Leh to Diskit or Hunder'], ['Nights', '2 or more'], ['Permit', 'Needed'], ['Best time', 'June to September'], ['Highlights', 'Diskit, Hunder, Turtuk']],
    sections: [
      { h: 'What to see', list: [
        ['Khardung La', 'The pass north of Leh. Stop briefly at the top; do not linger at that altitude.'],
        ['Diskit', 'The valley’s main monastery and its Maitreya statue.'],
        ['Hunder', 'Sand dunes between the mountains, with Bactrian camels, a reminder of the old caravan trade.'],
        ['Turtuk', 'A Balti village of stone houses and apricot orchards near the Line of Control, open to visitors since 2010.'],
      ] },
    ],
    tip: 'Nubra is lower than Leh, so it is a good place to sleep well. Go there before Pangong, which is higher and colder.',
    faqs: [
      ['How high is Khardung La?', 'It is one of the highest motorable passes in the world, well over 5,000 metres. Signboards and surveys give different figures.'],
      ['Do I need a permit for Nubra?', 'Yes. Indian citizens need an Inner Line Permit and foreign nationals a Protected Area Permit, usually arranged through a registered agency.'],
      ['Can I go from Nubra to Pangong directly?', 'Often yes, by a road through Shyok, when it is open. Conditions vary, so check locally.'],
    ],
    related: [['Pangong Lake', l('pangong-lake')], ['Altitude and permits', l('altitude-and-permits')], ['Monasteries of Ladakh', l('monasteries')], photo],
  }),
  pl({
    slug: 'pangong-lake', category: 'Valleys and lakes', where: 'Pangong', geo: [33.75, 78.66], journeys: 'Pangong',
    name: 'Pangong Lake',
    title: 'Pangong Lake: colour, cold and a night by the water',
    seoTitle: 'Pangong Lake Ladakh: When to Go, Permits, Staying',
    description: 'Pangong Lake guide: the high saltwater lake that changes colour through the day, how to get there from Leh, permits, cold nights and when to go.',
    kicker: 'The changing lake', image: 'pangong.jpg',
    sub: 'A long, high lake that shifts from turquoise to deep blue as the light moves.',
    answer: ['Should I stay overnight at Pangong Lake?', 'Yes, if you are well acclimatised. Pangong lies at about 4,300 m, and a night there means you see the lake at dawn and dusk, when the colours are best. Nights are cold even in summer. A day trip from Leh is possible but long and rushed.'],
    facts: [['Altitude', 'About 4,300 m'], ['From Leh', 'About 5 hours via Chang La'], ['Nights', '1'], ['Permit', 'Needed'], ['Best time', 'June to September; frozen in winter'], ['Bring', 'Warm layers, sunscreen, water']],
    sections: [
      { h: 'The lake', p: ['Pangong Tso is a long, narrow saltwater lake that stretches from Ladakh into Tibet. Its colour changes through the day with light and cloud, from pale green to vivid turquoise to deep blue. In winter it freezes solid.'] },
      { h: 'Visiting well', p: ['Sleep at Pangong only after several nights at Leh or Nubra. Camps and guesthouses are simple, power may be limited, and nights can drop below freezing. Keep to existing tracks along the shore, and take your rubbish back with you.'] },
    ],
    tip: 'Be on the shore at first light. The lake is still, the colours are softest, and the day visitors from Leh have not yet arrived.',
    faqs: [
      ['How high is Pangong Lake?', 'About 4,300 metres.'],
      ['How far is Pangong from Leh?', 'About 5 hours by road, over Chang La.'],
      ['When does Pangong Lake freeze?', 'In the depth of winter, roughly from December or January.'],
    ],
    related: [['Nubra Valley', l('nubra-valley')], ['Altitude and permits', l('altitude-and-permits')], ['Leh', l('leh')], photo],
  }),
  pl({
    slug: 'spiti-valley', category: 'Valleys and lakes', where: 'Spiti', geo: [32.2276, 78.0711], journeys: 'Spiti|Kaza|Tabo',
    name: 'Spiti Valley',
    title: 'Spiti Valley: Tabo, Key and the high villages',
    seoTitle: 'Spiti Valley Guide: Tabo, Key Monastery, Kaza, Chandratal',
    description: 'Spiti Valley guide: Tabo’s 10th-century monastery, Key gompa, Kaza, the high villages and Chandratal lake, with routes, timing and acclimatisation tips.',
    kicker: 'The middle land', image: 'g-monastery.jpg',
    sub: 'A cold desert valley of ancient monasteries and villages clinging to the mountains.',
    answer: ['What is special about Spiti Valley?', 'Spiti is a high, cold desert valley in Himachal Pradesh, culturally close to Ladakh and Tibet. It holds Tabo monastery, founded in 996, the hilltop Key gompa, and some of the highest villages in India. The road via Kinnaur also acclimatises you gently for Ladakh.'],
    facts: [['State', 'Himachal Pradesh'], ['Main town', 'Kaza, about 3,800 m'], ['Days needed', '4 to 6'], ['Best time', 'June to September'], ['Route', 'Via Kinnaur from Shimla, or from Manali via Kunzum La'], ['Highlights', 'Tabo, Key, Langza, Chandratal']],
    sections: [
      { h: 'What to see', list: [
        ['Tabo', 'A monastery founded in 996, with clay sculptures and wall paintings in its ancient halls.'],
        ['Key gompa', 'A monastery stacked on a conical hill above the Spiti river.'],
        ['High villages', 'Langza, Hikkim and Komic, among the highest inhabited villages in India.'],
        ['Chandratal', 'A crescent lake near Kunzum La, reached on the way to Manali or Lahaul.'],
      ] },
      { h: 'Spiti before Ladakh', p: ['Coming up through Kinnaur into Spiti and then on to Ladakh is the gentlest way to gain altitude by road, which is why DV’s Spiti, Ladakh and Kashmir journey takes this route.'] },
    ],
    tip: 'Do not rush the Kinnaur road. A night at Sangla or Kalpa makes the climb into Spiti much easier.',
    faqs: [
      ['Is Spiti part of Ladakh?', 'No. Spiti is in Himachal Pradesh, though it shares much of Ladakh’s Buddhist culture and landscape.'],
      ['How old is Tabo monastery?', 'It was founded in 996, making it one of the oldest functioning Buddhist monasteries in the Himalaya.'],
      ['When can I visit Spiti?', 'June to September for both road routes. The Kinnaur road may stay open longer, but winter travel is hard.'],
    ],
    related: [['Leh', l('leh')], ['Altitude and permits', l('altitude-and-permits')], journeys, culture],
  }),
];

const ladakhPlan: Guide[] = [
  g({
    slug: 'places-to-visit', name: 'Places to visit in Ladakh',
    title: 'Places to visit in Ladakh and Spiti',
    seoTitle: 'Places to Visit in Ladakh and Spiti: A Tour Leader’s List',
    description: 'The best places to visit in Ladakh and Spiti: Leh, the Indus monasteries, Nubra, Pangong and Spiti’s villages, chosen by a tour leader who travels there.',
    kicker: 'Where to go', image: 'pangong.jpg',
    sub: 'Monasteries, high lakes and mountain villages, in the right order for your body.',
    answer: ['What are the best places to visit in Ladakh?', 'Leh and the monasteries of the Indus valley first, while you acclimatise. Then Nubra Valley over Khardung La, and a night at Pangong Lake. With more time, add Alchi and Lamayuru to the west, the Dah Hanu villages, and Spiti Valley on the road in from Himachal.'],
    facts: [['Start', 'Leh, 3 nights'], ['Then', 'Nubra, then Pangong'], ['West', 'Alchi, Lamayuru, Dah Hanu'], ['By road', 'Spiti via Kinnaur'], ['Days needed', '8 to 14'], ['Season', 'June to September']],
    sections: [],
    faqs: [
      ['How many days do I need in Ladakh?', 'At least 8 days including acclimatisation. Ten to fourteen lets you add the west and a slower pace.'],
      ['What order should I visit Ladakh in?', 'Leh first, then Nubra, which is lower, then Pangong, which is higher. Going higher gradually is safer.'],
      ['Is Ladakh good for photography?', 'Exceptionally. The clear air, monasteries and high lakes make it one of India’s great photographic regions.'],
    ],
    related: [['Ladakh itinerary', l('itinerary')], ['Altitude and permits', l('altitude-and-permits')], ['Ladakh and Spiti guide', L], photo],
  }),
  g({
    slug: 'itinerary', name: 'Ladakh itinerary',
    title: 'Ladakh itinerary: 8 and 12 days, paced for altitude',
    seoTitle: 'Ladakh Itinerary: 8 and 12 Days, Paced for Altitude',
    description: 'Ladakh itineraries for 8 and 12 days, built around safe acclimatisation: Leh, the monasteries, Nubra, Pangong, Alchi and Lamayuru.',
    kicker: 'Plan your route', image: 'g-ladakh.jpg',
    sub: 'Routes that put your body first and the views second.',
    answer: ['What is a good Ladakh itinerary?', 'For 8 days: three nights in Leh with gentle monastery visits, two nights in Nubra, one at Pangong, and a last night in Leh. For 12 days, add Alchi, Lamayuru and the Dah Hanu villages to the west. Never fly in and drive over a high pass the next day.'],
    facts: [['Minimum', '8 days'], ['Better', '12 days'], ['Rule', 'Three nights in Leh first'], ['Transport', 'Car with local driver'], ['Season', 'June to September'], ['Planned by', 'DV, on request']],
    sections: [
      { h: '8 days', list: [
        ['Day 1', 'Fly to Leh. Rest completely.'],
        ['Day 2', 'Short walks in Leh: old town, bazaar.'],
        ['Day 3', 'Thiksey morning prayers, Shey, Hemis.'],
        ['Days 4 to 5', 'Over Khardung La to Nubra: Diskit, Hunder, perhaps Turtuk.'],
        ['Day 6', 'Nubra to Pangong via Shyok, if open.'],
        ['Day 7', 'Dawn at Pangong, back to Leh via Chang La.'],
        ['Day 8', 'Fly out.'],
      ] },
      { h: '12 days', p: ['Add two or three nights to the west of Leh: Likir, Alchi’s painted temples, Lamayuru’s moonland, and the Brokpa villages of Dah Hanu. Or arrive by road through Spiti or from Srinagar via Kargil, which acclimatises you along the way.'] },
    ],
    tip: 'Build a spare day into any Ladakh trip. Weather, roads and bodies all keep their own schedule up here.',
    faqs: [
      ['Is 5 days enough for Ladakh?', 'It is too short to acclimatise and see Nubra and Pangong safely. Eight days is a sensible minimum.'],
      ['Should I fly or drive to Leh?', 'Driving up gradually is better for acclimatisation; flying is faster but needs proper rest days on arrival.'],
      ['When is the best time for a Ladakh trip?', 'June to September, when the passes are open.'],
    ],
    related: [['Places to visit in Ladakh', l('places-to-visit')], ['Altitude and permits', l('altitude-and-permits')], ['Spiti Valley', l('spiti-valley')], journeys],
  }),
  g({
    slug: 'altitude-and-permits', name: 'Altitude and permits in Ladakh',
    title: 'Ladakh altitude and permits: what you need to know',
    seoTitle: 'Ladakh Altitude Sickness and Permits: A Practical Guide',
    description: 'Practical guide to altitude and permits in Ladakh: acclimatising safely, symptoms to watch, and which areas need an Inner Line or Protected Area Permit.',
    kicker: 'Before you go', image: 'g-taglangla.jpg',
    sub: 'The two things that decide whether a Ladakh trip goes well.',
    answer: ['How do I avoid altitude sickness in Ladakh?', 'Rest fully on the day you arrive in Leh, spend at least three nights there before going higher, drink plenty of water, avoid alcohol early on and climb gradually. Talk to your doctor before travelling. If symptoms worsen, do not go higher, and descend if they become severe.'],
    facts: [['Leh', 'About 3,500 m'], ['Nubra', 'Lower than Leh'], ['Pangong', 'About 4,300 m'], ['Passes', 'Over 5,000 m'], ['Permits', 'Needed for Nubra, Pangong, Dah Hanu and other areas'], ['Arranged by', 'Registered local agencies']],
    sections: [
      { h: 'Altitude', list: [
        ['Mild symptoms', 'Headache, poor sleep, loss of appetite and breathlessness on stairs are common in the first days.'],
        ['Warning signs', 'Severe headache, vomiting, confusion, loss of balance or breathlessness at rest. Stop, do not go higher, and get medical help.'],
        ['Prevention', 'Slow ascent, rest days, water. Ask your doctor about medication before you travel.'],
      ] },
      { h: 'Permits', p: ['Areas close to the borders, including Nubra, Pangong, Tso Moriri and Dah Hanu, need permits. Indian citizens apply for an Inner Line Permit; foreign nationals need a Protected Area Permit, which is normally arranged through a registered travel agency. Rules change, so check the current requirements before you travel and carry copies of your passport and permit.'] },
    ],
    tip: 'The fittest people often struggle most, because they rush. Walk as if you were sixty and in no hurry.',
    faqs: [
      ['Do foreigners need a permit for Ladakh?', 'Not for Leh itself, but yes for protected areas such as Nubra, Pangong and Dah Hanu. A registered agency usually arranges it.'],
      ['Is Ladakh safe for older travellers?', 'Many older travellers visit happily with a slow, well-planned itinerary. Speak to your doctor first.'],
      ['How long should I acclimatise in Leh?', 'At least two full days, ideally three nights, before going over the high passes.'],
    ],
    related: [['Ladakh itinerary', l('itinerary')], ['Leh', l('leh')], ['Ladakh photography and altitude', '/journal/ladakh-photography-and-altitude/'], ['India travel questions', '/faq/']],
  }),
];

export const ladakhSet: GuideSet = { key: 'ladakh', name: 'Ladakh', base: L, type: 'State', plan: ladakhPlan, places: ladakhPlaces, categories: ['Leh and around', 'Valleys and lakes'] };

// ================================================================ Kerala
const K = '/destinations/kerala/';
const k = (s: string) => `${K}${s}/`;

const keralaPlaces: Guide[] = [
  pl({
    slug: 'kochi', category: 'Coast and backwaters', where: 'Kochi', geo: [9.9658, 76.2421], journeys: 'Kochi|Cochin',
    name: 'Kochi',
    title: 'Fort Kochi and Mattancherry: a walker’s guide',
    seoTitle: 'Fort Kochi Travel Guide: Fishing Nets, Jew Town, Kathakali',
    description: 'Fort Kochi and Mattancherry guide: the Chinese fishing nets, St Francis Church, the Dutch Palace, Jew Town and a Kathakali evening, from a tour leader.',
    kicker: 'Queen of the Arabian Sea', image: 'kathakali.jpg',
    sub: 'A port town shaped by spice traders, Portuguese, Dutch, British and Jewish communities.',
    answer: ['What should I see in Fort Kochi?', 'Walk Fort Kochi’s seafront for the Chinese fishing nets at dawn, visit St Francis Church and the old colonial streets, then cross to Mattancherry for the Dutch Palace murals, Jew Town and the Paradesi Synagogue. End with a Kathakali performance. Two days is ideal.'],
    facts: [['Type', 'Historic port and spice town'], ['Days needed', '2'], ['Airport', 'Cochin International'], ['Best time', 'October to March'], ['Good for', 'History, food, culture, walking'], ['Evening', 'Kathakali performance']],
    sections: [
      { h: 'What to see', list: [
        ['Chinese fishing nets', 'Great cantilevered nets on the shore, best watched at dawn as the crews work them.'],
        ['St Francis Church', 'One of the oldest European churches in India, where Vasco da Gama was first buried in 1524.'],
        ['Mattancherry Palace', 'Known as the Dutch Palace, with remarkable Hindu murals inside.'],
        ['Jew Town and the Paradesi Synagogue', 'Spice warehouses, antique shops and a synagogue of 1568.'],
        ['Kathakali', 'Watch the make-up being applied before a short performance of Kerala’s classical dance-drama.'],
      ] },
    ],
    tip: 'Arrive early at a Kathakali show to watch the hour-long make-up. It is as memorable as the dance.',
    faqs: [
      ['How many days do I need in Kochi?', 'Two days covers Fort Kochi, Mattancherry and a Kathakali evening at an easy pace.'],
      ['When is the best time to visit Kochi?', 'October to March, after the monsoon.'],
      ['Where can I see Kathakali in Kochi?', 'Several cultural centres in Fort Kochi hold short evening performances for visitors.'],
    ],
    related: [['Kerala backwaters', k('backwaters')], ['Kerala itinerary', k('itinerary')], culture, photo],
  }),
  pl({
    slug: 'backwaters', category: 'Coast and backwaters', where: 'Alappuzha and Kumarakom', geo: [9.4981, 76.3388], journeys: 'backwaters|Kumarakom|Alleppey|Alappuzha',
    name: 'Kerala backwaters',
    title: 'Kerala backwaters: houseboats, canoes and village life',
    seoTitle: 'Kerala Backwaters Guide: Alleppey, Kumarakom, Houseboats',
    description: 'Kerala backwaters guide: houseboat or canoe, Alappuzha or Kumarakom, how long to stay and the best season, from a tour leader who plans Kerala journeys.',
    kicker: 'Life on the water', image: 'fishing.jpg',
    sub: 'Canals, lakes and paddy fields where villages still live along the water.',
    answer: ['Is a houseboat the best way to see the Kerala backwaters?', 'A night on a houseboat is a lovely way to slow down, but the narrow canals and village life are often best seen from a small country canoe. Many travellers do both: a canoe morning in the village canals and a night on a houseboat around Vembanad Lake, near Alappuzha or Kumarakom.'],
    facts: [['Main areas', 'Alappuzha (Alleppey), Kumarakom'], ['Nights', '1 to 2'], ['Options', 'Houseboat, canoe, lakeside stay'], ['Best time', 'October to March'], ['Good for', 'Rest, birds, village life'], ['Event', 'Snake-boat races in the monsoon']],
    sections: [
      { h: 'Ways to see the backwaters', list: [
        ['Houseboat', 'Converted rice barges (kettuvallam) with bedrooms and a cook. Choose a quieter route and a well-run boat.'],
        ['Country canoe', 'Small, quiet boats that reach the narrow canals where houseboats cannot go.'],
        ['Lakeside stay', 'A homestay or resort by the water, with walks through paddy fields.'],
      ] },
      { h: 'Snake-boat races', p: ['In the monsoon months, villages race long snake boats crewed by dozens of oarsmen. The best known is the Nehru Trophy race on Punnamada Lake near Alappuzha, usually in August.'] },
    ],
    tip: 'Ask for a canoe at first light. The canals are mirror-still, the birds are out, and the villages are washing and fishing on the banks.',
    faqs: [
      ['Alleppey or Kumarakom: which is better?', 'Alappuzha has the widest choice of houseboats and canals; Kumarakom is quieter, with lakeside stays and good birding.'],
      ['How long should I spend on the backwaters?', 'One or two nights is enough for most travellers.'],
      ['When is the Nehru Trophy boat race?', 'Usually in August. Confirm the date for your year.'],
    ],
    related: [['Kochi', k('kochi')], ['Munnar', k('munnar')], ['Kerala itinerary', k('itinerary')], photo],
  }),
  pl({
    slug: 'munnar', category: 'Hills and forests', where: 'Munnar', geo: [10.0889, 77.0595], journeys: 'Munnar',
    name: 'Munnar',
    title: 'Munnar: tea hills of the Western Ghats',
    seoTitle: 'Munnar Travel Guide: Tea Gardens, Eravikulam, Walks',
    description: 'Munnar guide: rolling tea estates, Eravikulam National Park and the Nilgiri tahr, the best walks and when to go, from a Kerala tour leader.',
    kicker: 'Tea country', image: 'smiles.jpg',
    sub: 'Cool hills folded in tea, high in the Western Ghats.',
    answer: ['Is Munnar worth visiting?', 'Yes, for a cool break and beautiful walking. Munnar sits at about 1,600 m in the Western Ghats, surrounded by tea estates. Walk through the gardens with the pickers, visit a tea factory, and see the Nilgiri tahr in Eravikulam National Park. Two nights is ideal.'],
    facts: [['Altitude', 'About 1,600 m'], ['Nights', '2'], ['From Kochi', 'About 4 hours'], ['Best time', 'September to March'], ['Good for', 'Walking, tea, cool weather'], ['Wildlife', 'Nilgiri tahr in Eravikulam']],
    sections: [
      { h: 'What to do', list: [
        ['Tea estate walks', 'Early morning through the gardens, when mist lies in the valleys.'],
        ['A tea factory', 'See the leaf withered, rolled and dried.'],
        ['Eravikulam National Park', 'Home of the Nilgiri tahr, a mountain goat found only in the Western Ghats. The park usually closes for a period in the calving season.'],
        ['Neelakurinji', 'A shrub that flowers across the hills only once every twelve years, turning them blue.'],
      ] },
    ],
    tip: 'Stay outside town on an estate. The best of Munnar is in its quiet early mornings, not its busy centre.',
    faqs: [
      ['How far is Munnar from Kochi?', 'About 4 hours by road.'],
      ['When does Neelakurinji bloom in Munnar?', 'Once every twelve years; the last mass flowering was in 2018.'],
      ['Is Munnar cold?', 'Pleasantly cool by day and cold at night in winter. Bring a warm layer.'],
    ],
    related: [['Periyar', k('periyar')], ['Kerala backwaters', k('backwaters')], ['Kerala itinerary', k('itinerary')], wild],
  }),
  pl({
    slug: 'periyar', category: 'Hills and forests', where: 'Thekkady', geo: [9.6031, 77.1615], journeys: 'Periyar|Thekkady',
    name: 'Periyar',
    title: 'Periyar and Thekkady: forest, lake and spice gardens',
    seoTitle: 'Periyar Tiger Reserve and Thekkady: Visiting Guide',
    description: 'Periyar Tiger Reserve and Thekkady guide: the lake boat ride, forest walks, spice plantations and the wildlife you may see, from a Kerala tour leader.',
    kicker: 'Forest and spice', image: 'elephant.jpg',
    sub: 'A forest reserve around a lake, ringed by cardamom and pepper gardens.',
    answer: ['What can I see at Periyar?', 'Periyar Tiger Reserve, at Thekkady, is a forest around a large man-made lake. Elephants, gaur, deer and many birds are often seen from the lake boats or on guided walks; tigers live here but are rarely seen. The spice gardens of cardamom and pepper around Thekkady are a highlight.'],
    facts: [['Town', 'Thekkady'], ['Nights', '2'], ['From Munnar', 'About 3 to 4 hours'], ['Best time', 'October to March'], ['Activities', 'Lake boat, guided walks, spice gardens'], ['Tigers', 'Present but rarely seen']],
    sections: [
      { h: 'Things to do', list: [
        ['Lake boat', 'Watch for elephants and gaur coming to the water’s edge.'],
        ['Guided forest walks', 'Led by trained local guides, many from forest communities.'],
        ['Spice gardens', 'Cardamom, pepper, cinnamon and coffee growing side by side.'],
        ['Kalaripayattu', 'Evening demonstrations of Kerala’s traditional martial art.'],
      ] },
    ],
    tip: 'Book the earliest walk or boat. Wildlife is most active in the first hours of the day.',
    faqs: [
      ['Can I see tigers at Periyar?', 'Rarely. Periyar is better for elephants, gaur and birds; for tigers, go to Ranthambore or central India.'],
      ['How far is Thekkady from Munnar?', 'About 3 to 4 hours by road.'],
      ['What spices grow in Thekkady?', 'Cardamom, pepper, cinnamon, clove and more.'],
    ],
    related: [['Munnar', k('munnar')], ['Ranthambore', '/destinations/rajasthan/ranthambore/'], wild, ['Kerala itinerary', k('itinerary')]],
  }),
  pl({
    slug: 'theyyam', category: 'North Kerala', where: 'Kannur', geo: [11.8745, 75.3704], journeys: 'Kannur|Theyyam',
    name: 'Theyyam in North Kerala',
    title: 'Theyyam: the living gods of North Kerala',
    seoTitle: 'Theyyam in Kannur: When and How to See It Respectfully',
    description: 'How to see Theyyam in North Kerala: what it is, the season, where it happens around Kannur, and how to watch and photograph it respectfully.',
    kicker: 'Ritual, not performance', image: 'theyyam.jpg',
    sub: 'A night-long ritual in which performers become gods in village shrines.',
    answer: ['What is Theyyam and when can I see it?', 'Theyyam is a ritual of North Kerala in which a performer, after hours of preparation, is believed to become a deity and blesses the village. It takes place in family and village shrines around Kannur and Kasaragod, mainly from about November to May, often through the night. Schedules are local and change daily.'],
    facts: [['Where', 'Kannur and Kasaragod districts'], ['Season', 'Roughly November to May'], ['When', 'Often night to morning'], ['Nights', '2 to 3 to see several'], ['Finding them', 'Local knowledge is essential'], ['Etiquette', 'Modest dress, no flash, never block the deity']],
    sections: [
      { h: 'Watching respectfully', list: [
        ['It is worship', 'Theyyam is not staged for visitors. Stand back, dress modestly, and follow the lead of local people.'],
        ['Photography', 'Allowed at many shrines, but never use flash, never step into the ritual space and never block the deity’s path.'],
        ['Go with someone local', 'Schedules are shared by word of mouth. A local guide knows where and when, and makes introductions.'],
      ] },
    ],
    tip: 'Stay for the dawn hours. The most powerful moments often come after the crowds have gone home.',
    faqs: [
      ['When is Theyyam season?', 'Roughly November to May, peaking in the winter months, with performances at different shrines on different days.'],
      ['Can tourists watch Theyyam?', 'Yes, respectfully, as guests at a religious ritual.'],
      ['Where is Theyyam performed?', 'In village and family shrines in Kannur and Kasaragod districts of North Kerala.'],
    ],
    related: [['Theyyam guide (journal)', '/journal/theyyam-kerala-guide/'], fest, photo, ['Kerala itinerary', k('itinerary')]],
  }),
];

const keralaPlan: Guide[] = [
  g({
    slug: 'places-to-visit', name: 'Places to visit in Kerala',
    title: 'Places to visit in Kerala: coast, hills and rituals',
    seoTitle: 'Places to Visit in Kerala: A Tour Leader’s Guide',
    description: 'The best places to visit in Kerala: Fort Kochi, the backwaters, Munnar, Periyar and Theyyam country in the north, chosen by a tour leader.',
    kicker: 'Where to go', image: 'drummers.jpg',
    sub: 'Port towns, backwaters, tea hills, forests and the rituals of the north.',
    answer: ['What are the best places to visit in Kerala?', 'Fort Kochi for history and culture, the backwaters around Alappuzha or Kumarakom, the tea hills of Munnar, the forests and spice gardens of Periyar, and, from about November to May, Theyyam in North Kerala. Ten days covers the classic loop without hurry.'],
    facts: [['Culture', 'Kochi, Theyyam country'], ['Water', 'Alappuzha, Kumarakom'], ['Hills', 'Munnar'], ['Wildlife', 'Periyar'], ['Days needed', '8 to 12'], ['Season', 'October to March']],
    sections: [],
    faqs: [
      ['How many days do I need for Kerala?', 'Eight to twelve days for the classic loop of Kochi, Munnar, Periyar and the backwaters.'],
      ['When is the best time to visit Kerala?', 'October to March. The monsoon, June to September, is green and good for Ayurveda.'],
      ['Can I combine Kerala with the rest of South India?', 'Yes. Kerala combines naturally with Karnataka and Tamil Nadu, as in DV’s South India journeys.'],
    ],
    related: [['Kerala itinerary', k('itinerary')], ['Kerala and South India guide', K], culture, journeys],
  }),
  g({
    slug: 'itinerary', name: 'Kerala itinerary',
    title: 'Kerala itinerary: 8 and 12 days',
    seoTitle: 'Kerala Itinerary: 8 and 12 Day Routes from Kochi',
    description: 'Kerala itineraries for 8 and 12 days, from Kochi through Munnar, Periyar and the backwaters, with Theyyam in the north in season.',
    kicker: 'Plan your route', image: 'fishing.jpg',
    sub: 'A relaxed loop from the coast to the hills and back to the water.',
    answer: ['What is a good Kerala itinerary?', 'For 8 days: two nights in Fort Kochi, two in Munnar, two at Periyar and two on the backwaters near Alappuzha or Kumarakom. For 12 days, add North Kerala for Theyyam in season, or a few days on the coast at Marari. Fly in and out of Kochi.'],
    facts: [['Gateway', 'Kochi'], ['Loop', 'Kochi, Munnar, Periyar, backwaters'], ['Add', 'Kannur for Theyyam, Marari beach'], ['Transport', 'Car with driver'], ['Season', 'October to March'], ['Planned by', 'DV, on request']],
    sections: [
      { h: '8 days', list: [
        ['Days 1 to 2', 'Fort Kochi and Mattancherry, Kathakali evening.'],
        ['Days 3 to 4', 'Munnar: tea walks, Eravikulam.'],
        ['Days 5 to 6', 'Periyar: lake, forest walk, spice gardens.'],
        ['Days 7 to 8', 'Backwaters: canoe and houseboat, then back to Kochi.'],
      ] },
      { h: '12 days', p: ['Add three nights around Kannur for Theyyam (roughly November to May), reached by train or road from Kochi, and a final night on the beach at Marari before flying out.'] },
    ],
    tip: 'Do the hills before the backwaters. Ending on the water is the most relaxing way to finish a trip.',
    faqs: [
      ['Is a week enough for Kerala?', 'A week covers Kochi, Munnar and the backwaters; eight to ten days adds Periyar comfortably.'],
      ['Where should I fly into for Kerala?', 'Kochi is the most convenient for most routes.'],
      ['When can I see Theyyam?', 'Roughly November to May, in North Kerala.'],
    ],
    related: [['Places to visit in Kerala', k('places-to-visit')], ['Theyyam', k('theyyam')], journeys, culture],
  }),
];

export const keralaSet: GuideSet = { key: 'kerala', name: 'Kerala', base: K, type: 'State', plan: keralaPlan, places: keralaPlaces, categories: ['Coast and backwaters', 'Hills and forests', 'North Kerala'] };

// ================================================================ Varanasi
const V = '/destinations/varanasi/';
const v = (s: string) => `${V}${s}/`;

const varanasiPlaces: Guide[] = [
  pl({
    slug: 'ghats', category: 'On the river', where: 'Varanasi', geo: [25.3069, 83.0107], journeys: 'Varanasi',
    name: 'The ghats of Varanasi',
    title: 'The ghats of Varanasi: a guide to the riverfront',
    seoTitle: 'Ghats of Varanasi: Dashashwamedh, Manikarnika, Assi',
    description: 'A guide to the ghats of Varanasi: Assi, Dashashwamedh, Manikarnika and more, the dawn boat ride, and how to behave at the cremation ghats.',
    kicker: 'Steps down to the Ganges', image: 'hero.jpg',
    sub: 'Kilometres of stone steps where life, worship and death meet the river.',
    answer: ['Which ghats should I see in Varanasi?', 'Take a dawn boat from Assi or Dashashwamedh along the whole riverfront, then walk the ghats. Dashashwamedh is the busiest, with the evening aarti; Manikarnika is the main cremation ghat; Assi, in the south, is calmer. Walking between them is the best way to understand the city.'],
    facts: [['Number', 'Around 80 or more ghats'], ['Busiest', 'Dashashwamedh'], ['Cremation', 'Manikarnika, Harishchandra'], ['Calmer', 'Assi and the southern ghats'], ['Best time', 'Dawn by boat, late afternoon on foot'], ['Etiquette', 'No photographs of cremations']],
    sections: [
      { h: 'The dawn boat', p: ['At sunrise, pilgrims bathe, priests pray and washermen beat clothes on stones, all in soft gold light. A rowing boat along the river at this hour is the single most memorable thing to do in Varanasi.'] },
      { h: 'Manikarnika and respect', p: ['Cremations take place day and night at Manikarnika. You may watch quietly from a respectful distance, but do not photograph the cremations, and decline anyone who offers to take you closer for money or asks for donations for wood.'] },
    ],
    tip: 'Do the boat at dawn and walk the ghats in the late afternoon, when the light turns warm and the city comes down to the river.',
    faqs: [
      ['How many ghats are there in Varanasi?', 'Around 80 or more, stretching several kilometres along the Ganges.'],
      ['Can I photograph cremations at Manikarnika?', 'No. Photographing cremations is not allowed and is deeply disrespectful.'],
      ['What is the best time for a boat ride in Varanasi?', 'Sunrise, when the ghats are busiest with worship and the light is soft.'],
    ],
    related: [['Ganga aarti', v('ganga-aarti')], ['Varanasi photography guide', '/journal/varanasi-photography-guide/'], ['Varanasi itinerary', v('itinerary')], photo],
  }),
  pl({
    slug: 'ganga-aarti', category: 'On the river', where: 'Varanasi', geo: [25.3060, 83.0104], journeys: 'Varanasi',
    name: 'Ganga aarti',
    title: 'Ganga aarti in Varanasi: where and how to watch',
    seoTitle: 'Ganga Aarti Varanasi: Where to Watch and What to Expect',
    description: 'The evening Ganga aarti at Dashashwamedh and Assi ghats: what happens, where to watch from the steps or a boat, timings by season and tips.',
    kicker: 'Fire on the river', image: 'aarti.jpg',
    sub: 'An evening offering of fire, song and bells to the river goddess.',
    answer: ['Where is the best place to watch the Ganga aarti?', 'The main evening Ganga aarti is at Dashashwamedh Ghat, where young priests swing great brass lamps in unison to chants and bells. Watch from a boat for the full view or from the steps for the atmosphere. Arrive early in the cool season. A smaller morning aarti is held at Assi Ghat.'],
    facts: [['Main evening aarti', 'Dashashwamedh Ghat'], ['Morning aarti', 'Assi Ghat'], ['Time', 'Around sunset; varies by season'], ['Duration', 'About 45 minutes'], ['Views', 'From a boat or the steps'], ['Arrive', 'Early, especially in winter']],
    sections: [
      { h: 'What happens', p: ['As dusk falls, a line of priests in matching robes performs the aarti with incense, conch shells, yak-tail fans and large multi-tiered lamps, moving in time to chanting and bells. Pilgrims float small leaf boats of flowers and candles on the river.'] },
    ],
    tip: 'Watch once from a boat and once from the steps if you have two evenings. They are two different experiences.',
    faqs: [
      ['What time is the Ganga aarti?', 'Around sunset, so it moves with the seasons. Check locally on the day.'],
      ['Is there a morning aarti in Varanasi?', 'Yes, at Assi Ghat around dawn.'],
      ['Is the boat or the ghat better for the aarti?', 'A boat gives the full view; the steps give the sound and crowd. Both are worth doing.'],
    ],
    related: [['The ghats', v('ghats')], ['Old city and Kashi Vishwanath', v('old-city')], fest, photo],
  }),
  pl({
    slug: 'old-city', category: 'City and beyond', where: 'Varanasi', geo: [25.3109, 83.0107], journeys: 'Varanasi',
    name: 'Old city and Kashi Vishwanath',
    title: 'Varanasi old city: lanes, temples and silk',
    seoTitle: 'Varanasi Old City: Lanes, Kashi Vishwanath and Silk',
    description: 'Walking Varanasi’s old city: the galis behind the ghats, Kashi Vishwanath temple, street food and Banarasi silk weaving, from a tour leader.',
    kicker: 'Behind the ghats', image: 'varanasi-sadhu.jpg',
    sub: 'A maze of lanes, shrines, sweet shops and silk looms behind the river.',
    answer: ['What is there to do in Varanasi’s old city?', 'Walk the narrow lanes, or galis, behind the ghats, past tiny shrines, sweet shops and sleeping cows. Visit the Kashi Vishwanath temple, one of the most sacred in India, try Banarasi street food, and see silk weavers at work. Go with a guide the first time: the lanes are a maze.'],
    facts: [['Highlights', 'Galis, Kashi Vishwanath, street food, silk'], ['Time needed', 'Half a day'], ['Best time', 'Morning after the boat'], ['Temple rules', 'Strict security; phones often not allowed'], ['Good for', 'Culture, food, photography'], ['Shopping', 'Banarasi silk']],
    sections: [
      { h: 'What to see', list: [
        ['The galis', 'Lanes barely wider than your shoulders, full of shrines and daily life.'],
        ['Kashi Vishwanath', 'The great Shiva temple, now reached by a broad corridor from the river. Security is strict and phones and bags may need to be deposited.'],
        ['Street food', 'Kachori-sabzi for breakfast, lassi, and Banarasi paan.'],
        ['Silk weaving', 'Weavers’ workshops where Banarasi brocade saris are made on handlooms.'],
      ] },
    ],
    tip: 'After your dawn boat, walk up into the lanes for kachori and chai. The old city is at its most alive in the morning.',
    faqs: [
      ['Can non-Hindus visit Kashi Vishwanath?', 'Rules have varied over time. Check current access and security rules locally before you go.'],
      ['Is Varanasi safe to walk?', 'Yes, with normal care. The lanes are confusing, so a guide helps the first time.'],
      ['What should I buy in Varanasi?', 'Banarasi silk, ideally from a weaver or reputable shop.'],
    ],
    related: [['The ghats', v('ghats')], ['Sarnath', v('sarnath')], culture, ['Varanasi itinerary', v('itinerary')]],
  }),
  pl({
    slug: 'sarnath', category: 'City and beyond', where: 'Sarnath', geo: [25.3811, 83.0225], journeys: 'Sarnath',
    name: 'Sarnath',
    title: 'Sarnath: where the Buddha first taught',
    seoTitle: 'Sarnath from Varanasi: Dhamek Stupa and Museum',
    description: 'Sarnath, where the Buddha gave his first sermon: the Dhamek Stupa, the ruins, the museum and the Ashoka lion capital, a short trip from Varanasi.',
    kicker: 'The first sermon', image: 'g-monastery.jpg',
    sub: 'A calm deer park and ruins, a short drive from the noise of Varanasi.',
    answer: ['Why is Sarnath important?', 'Sarnath, about 10 km from Varanasi, is where the Buddha gave his first sermon after enlightenment, making it one of Buddhism’s four great pilgrimage sites. See the Dhamek Stupa, the monastery ruins, and the museum, home of the Ashoka lion capital that became India’s national emblem.'],
    facts: [['Distance', 'About 10 km from Varanasi'], ['Time needed', 'Half a day'], ['Highlights', 'Dhamek Stupa, ruins, museum'], ['Museum', 'Ashoka lion capital'], ['Best time', 'Morning'], ['Good for', 'History, a quiet break']],
    sections: [
      { h: 'What to see', list: [
        ['Dhamek Stupa', 'A massive stupa marking the spot of the first sermon.'],
        ['The ruins', 'Foundations of monasteries and shrines, and the stump of an Ashokan pillar.'],
        ['Sarnath Museum', 'The polished lion capital of Ashoka’s pillar, India’s national emblem, and fine Buddhist sculpture. Check closing days.'],
        ['Modern temples', 'Temples built by Buddhist communities from Sri Lanka, Thailand, Tibet and Japan.'],
      ] },
    ],
    tip: 'Go in the morning after a dawn boat, and you will have had the two faces of Varanasi in one day.',
    faqs: [
      ['How far is Sarnath from Varanasi?', 'About 10 km, roughly 30 minutes by road.'],
      ['What happened at Sarnath?', 'The Buddha gave his first sermon here, setting in motion the wheel of the Dharma.'],
      ['Where is the Ashoka lion capital?', 'In the Sarnath Museum.'],
    ],
    related: [['Old city and Kashi Vishwanath', v('old-city')], ['Varanasi itinerary', v('itinerary')], heritage, ['Varanasi guide', V]],
  }),
];

const varanasiPlan: Guide[] = [
  g({
    slug: 'things-to-do', name: 'Things to do in Varanasi',
    title: 'Things to do in Varanasi: a tour leader’s list',
    seoTitle: 'Things to Do in Varanasi: A Tour Leader’s List',
    description: 'The best things to do in Varanasi: a dawn boat, the ghats, the evening Ganga aarti, the old city and Kashi Vishwanath, silk weavers and Sarnath.',
    kicker: 'Where to go', image: 'aarti.jpg',
    sub: 'The essential experiences of India’s holiest city.',
    answer: ['What are the must-do things in Varanasi?', 'Take a rowing boat along the ghats at dawn, watch the evening Ganga aarti at Dashashwamedh, walk the old city lanes to Kashi Vishwanath, eat street food, visit silk weavers, and spend a morning at Sarnath. Two full days is the minimum; three is better.'],
    facts: [['Dawn', 'Boat along the ghats'], ['Evening', 'Ganga aarti'], ['Day', 'Old city, Sarnath'], ['Days needed', '2 to 3'], ['Best season', 'October to March'], ['Festival', 'Dev Deepawali, usually November']],
    sections: [],
    faqs: [
      ['How many days do I need in Varanasi?', 'Two full days at minimum; three gives time to absorb it.'],
      ['When is the best time to visit Varanasi?', 'October to March. Dev Deepawali, when the ghats are lit with lamps, usually falls in November.'],
      ['Is Varanasi good for photography?', 'It is one of India’s great photographic cities, with clear rules about where not to photograph.'],
    ],
    related: [['Varanasi itinerary', v('itinerary')], ['Varanasi photography guide', '/journal/varanasi-photography-guide/'], ['Varanasi guide', V], photo],
  }),
  g({
    slug: 'itinerary', name: 'Varanasi itinerary',
    title: 'Varanasi itinerary: 2 and 3 days',
    seoTitle: 'Varanasi Itinerary: 2 and 3 Day Plans',
    description: 'Varanasi itineraries for 2 and 3 days, timed around the dawn boat and evening aarti, with the old city, Sarnath and silk weavers.',
    kicker: 'Plan your days', image: 'hero.jpg',
    sub: 'Days built around the river’s rhythm: dawn and dusk.',
    answer: ['How should I spend 2 days in Varanasi?', 'Day one: dawn boat along the ghats, breakfast in the old city lanes, rest at midday, walk the ghats in the afternoon and watch the evening aarti. Day two: Sarnath in the morning, silk weavers in the afternoon, and the aarti again, this time from a boat. Add a third day to slow down.'],
    facts: [['Ideal stay', '2 to 3 nights'], ['Rhythm', 'Out at dawn and dusk, rest at midday'], ['Getting around', 'On foot and by boat; car for Sarnath'], ['Season', 'October to March'], ['Arrive', 'By air or train'], ['Planned by', 'DV, on request']],
    sections: [
      { h: 'Two days', list: [
        ['Day 1 dawn', 'Rowing boat along the ghats.'],
        ['Day 1 morning', 'Old city lanes, Kashi Vishwanath, breakfast.'],
        ['Day 1 evening', 'Walk the ghats to Dashashwamedh for the aarti.'],
        ['Day 2 morning', 'Sarnath.'],
        ['Day 2 afternoon', 'Silk weavers, then the aarti from a boat.'],
      ] },
      { h: 'Three days', p: ['Add a slow day: the morning aarti at Assi, a walk along the southern ghats, a music performance, or simply time to sit on the steps and watch.'] },
    ],
    tip: 'Protect the middle of the day. Varanasi is intense, and you will enjoy dawn and dusk more if you rest in between.',
    faqs: [
      ['Is one day enough for Varanasi?', 'You can see the boat and aarti in one day, but two or three days lets you absorb the city.'],
      ['How do I get to Varanasi?', 'By air to Varanasi airport, or by train from Delhi and other cities.'],
      ['What should I wear in Varanasi?', 'Modest clothes covering shoulders and knees, and shoes that slip off easily for temples.'],
    ],
    related: [['Things to do in Varanasi', v('things-to-do')], ['The ghats', v('ghats')], journeys, culture],
  }),
];

export const varanasiSet: GuideSet = { key: 'varanasi', name: 'Varanasi', base: V, type: 'City', plan: varanasiPlan, places: varanasiPlaces, categories: ['On the river', 'City and beyond'] };

// ================================================================ Gujarat
const G = '/destinations/gujarat/';
const gj = (s: string) => `${G}${s}/`;

const gujaratPlaces: Guide[] = [
  pl({
    slug: 'rann-of-kutch', category: 'Kutch', where: 'Kutch', geo: [23.85, 69.8], journeys: 'Kutch|Bhuj|Rann',
    name: 'Rann of Kutch and Bhuj',
    title: 'Great Rann of Kutch and Bhuj: salt desert and craft villages',
    seoTitle: 'Rann of Kutch and Bhuj: Salt Desert and Craft Villages',
    description: 'Guide to the Great Rann of Kutch and Bhuj: the white salt desert, full-moon nights, the craft villages of Kutch and the best months to go.',
    kicker: 'The white desert', image: 'rann.jpg',
    sub: 'A vast white salt flat, and villages of embroiderers, weavers and potters.',
    answer: ['When is the best time to see the Rann of Kutch?', 'November to February, when the salt flat has dried after the monsoon and turns brilliant white. A full-moon night on the Rann is unforgettable. Base yourself in Bhuj or a village near the Rann, and spend time in the craft villages of Kutch, which are as rewarding as the desert itself.'],
    facts: [['Base', 'Bhuj or villages near the Rann'], ['Nights', '3 to 4 in Kutch'], ['Best time', 'November to February'], ['Highlight', 'Full-moon night on the salt'], ['Permit', 'Needed for the Rann; arranged locally'], ['Crafts', 'Embroidery, weaving, block print, rogan, pottery']],
    sections: [
      { h: 'The salt desert', p: ['The Great Rann is a seasonal salt marsh that floods in the monsoon and dries into a white crust in winter. Access to the white Rann near Dhordo requires a permit, usually issued on the way. The Rann Utsav festival brings tent cities and crowds in the season.'] },
      { h: 'Craft villages', list: [
        ['Bhujodi', 'Weaving, on handlooms in family workshops.'],
        ['Banni villages', 'Embroidery and mud-walled bhunga houses.'],
        ['Nirona', 'Rogan painting, copper bells and lacquer work.'],
        ['Ajrakhpur', 'Ajrakh block printing with natural dyes.'],
      ] },
    ],
    tip: 'Buy from the makers in the villages. The work is better, the price is fair, and you will meet the artisan.',
    faqs: [
      ['Is the Rann of Kutch white all year?', 'No. It floods in the monsoon and is white mainly from about November to February.'],
      ['Do I need a permit for the Rann of Kutch?', 'Yes, for the white Rann near the border; it is usually issued on the way.'],
      ['How many days do I need in Kutch?', 'Three or four nights for the Rann and the craft villages.'],
    ],
    related: [['Little Rann of Kutch', gj('little-rann')], ['Dholavira', gj('dholavira')], culture, photo],
  }),
  pl({
    slug: 'little-rann', category: 'Kutch', where: 'Little Rann of Kutch', geo: [23.4, 71.2], journeys: 'Little Rann',
    name: 'Little Rann of Kutch',
    title: 'Little Rann of Kutch: wild ass, salt pans and birds',
    seoTitle: 'Little Rann of Kutch: Wild Ass Sanctuary and Salt Pans',
    description: 'Little Rann of Kutch guide: the Indian wild ass sanctuary, Agariya salt workers, flamingos and winter birds, with safari tips and the best season.',
    kicker: 'Wild ass country', image: 'g-saltpans.jpg',
    sub: 'A cracked salt plain of wild ass, flamingos and salt workers.',
    answer: ['What can I see in the Little Rann of Kutch?', 'The Little Rann is home to the Indian wild ass, found in the wild nowhere else, in a sanctuary of salt flats and grassy islands. In winter it fills with flamingos, cranes and other birds. You can also meet the Agariya families who harvest salt by hand. Two nights is ideal.'],
    facts: [['Wildlife', 'Indian wild ass, birds, nilgai'], ['Nights', '2'], ['Best time', 'November to March'], ['Safaris', 'Jeep, early morning and late afternoon'], ['People', 'Agariya salt workers'], ['Closed', 'Usually in the monsoon']],
    sections: [
      { h: 'Safaris', p: ['Jeep drives cross the flat, shimmering desert to the grassy islands, or bets, where wild ass gather. Morning and late-afternoon drives give the best light and the most animals.'] },
      { h: 'The salt pans', p: ['In the dry season, Agariya families live on the Rann for months, pumping brine into shallow pans and raking salt by hand. Visit with a local guide and with respect for hard, poorly paid work.'] },
    ],
    tip: 'Stay at a local camp run by people from the area. Their naturalists know where the wild ass and birds are on any given week.',
    faqs: [
      ['Where can I see the Indian wild ass?', 'Only in the wild in the Little Rann of Kutch and nearby areas of Gujarat.'],
      ['When is the best time for the Little Rann?', 'November to March, with the most birds in mid-winter.'],
      ['How far is the Little Rann from Ahmedabad?', 'About 2.5 to 3 hours by road to the main camps.'],
    ],
    related: [['Rann of Kutch and Bhuj', gj('rann-of-kutch')], ['Ahmedabad', gj('ahmedabad')], wild, photo],
  }),
  pl({
    slug: 'ahmedabad', category: 'Heritage', where: 'Ahmedabad', geo: [23.0225, 72.5714], journeys: 'Ahmedabad',
    name: 'Ahmedabad',
    title: 'Ahmedabad: pols, stepwells and Gandhi’s ashram',
    seoTitle: 'Ahmedabad Travel Guide: Heritage Walk, Adalaj, Ashram',
    description: 'Ahmedabad guide: the UNESCO-listed old city and its pols, Sidi Saiyyed mosque, Adalaj stepwell, Sabarmati Ashram and the textile heritage.',
    kicker: 'India’s first World Heritage City', image: 'gujarat-fair.jpg',
    sub: 'A walled old city of wooden houses, mosques and stepwells.',
    answer: ['What should I see in Ahmedabad?', 'Ahmedabad’s walled old city became India’s first UNESCO World Heritage City in 2017. Walk its pols, neighbourhoods of carved wooden houses, see the stone lattice of Sidi Saiyyed mosque, the Adalaj stepwell outside town, and Sabarmati Ashram, Gandhi’s home for many years. Two days is ideal.'],
    facts: [['Type', 'UNESCO World Heritage City'], ['Days needed', '2'], ['Highlights', 'Pols, Sidi Saiyyed, Adalaj, Sabarmati Ashram'], ['Best time', 'November to February'], ['Good for', 'Heritage, architecture, textiles'], ['Gateway', 'For Kutch, Patan and Champaner']],
    sections: [
      { h: 'What to see', list: [
        ['The pols', 'Gated neighbourhoods of carved wooden houses, best seen on an early-morning heritage walk.'],
        ['Sidi Saiyyed mosque', 'Famous for its carved stone window of a tree with intertwined branches.'],
        ['Adalaj stepwell', 'A five-storey stepwell of 1499, richly carved, on the edge of the city.'],
        ['Sabarmati Ashram', 'Gandhi’s home from 1917 to 1930, from where he set out on the Salt March.'],
        ['Calico Museum', 'A fine textile collection, visited by guided tour with limited places. Book ahead.'],
      ] },
    ],
    tip: 'Do the old city walk at dawn. The pols are waking up, the light is soft, and the lanes are cool.',
    faqs: [
      ['Why is Ahmedabad a World Heritage City?', 'Its walled old city, with its pols, mosques and temples, was inscribed by UNESCO in 2017, the first Indian city to be listed.'],
      ['What is Adalaj stepwell?', 'A carved five-storey stepwell of 1499, about 20 km from central Ahmedabad.'],
      ['How many days do I need in Ahmedabad?', 'Two days covers the old city, Adalaj and the ashram.'],
    ],
    related: [['Patan and Modhera', gj('patan-modhera')], ['Champaner', gj('champaner')], heritage, ['Gujarat itinerary', gj('itinerary')]],
  }),
  pl({
    slug: 'patan-modhera', category: 'Heritage', where: 'Patan and Modhera', geo: [23.8493, 72.1266], journeys: 'Patan|Modhera',
    name: 'Patan and Modhera',
    title: 'Rani ki Vav and Modhera Sun Temple: Gujarat’s finest carving',
    seoTitle: 'Rani ki Vav Patan and Modhera Sun Temple: Guide',
    description: 'Rani ki Vav at Patan, the UNESCO-listed queen’s stepwell, and the 11th-century Modhera Sun Temple, plus Patola weaving: a day trip from Ahmedabad.',
    kicker: 'Stepwell and sun temple', image: 'g-colonnade.jpg',
    sub: 'A queen’s stepwell carved with hundreds of figures, and a temple aligned to the sun.',
    answer: ['Is Rani ki Vav worth visiting?', 'Yes. Rani ki Vav at Patan is an 11th-century stepwell descending through seven levels lined with hundreds of carved gods and goddesses, a UNESCO World Heritage Site since 2014. Combine it with the Modhera Sun Temple, built in 1026-27, and Patan’s Patola weavers in a full day from Ahmedabad.'],
    facts: [['Rani ki Vav', '11th century, UNESCO World Heritage'], ['Modhera', 'Sun Temple, 1026-27'], ['From Ahmedabad', 'About 2.5 to 3 hours'], ['Time needed', 'A full day'], ['Best time', 'November to February'], ['Craft', 'Patola double-ikat silk in Patan']],
    sections: [
      { h: 'What to see', list: [
        ['Rani ki Vav', 'A queen’s stepwell built in memory of a Solanki king, silted up for centuries and excavated in the 20th century, which is why its carving is so well preserved.'],
        ['Modhera Sun Temple', 'A temple of the Solanki dynasty with a great stepped tank in front, aligned so the sun lights the sanctum at the equinoxes.'],
        ['Patola weaving', 'Patan families weave double-ikat silk, where both warp and weft are dyed before weaving. A single sari can take months.'],
      ] },
    ],
    tip: 'Reach Rani ki Vav early, when the sun is low enough to light the carved walls down into the well.',
    faqs: [
      ['When was Rani ki Vav built?', 'In the 11th century, under the Solanki dynasty.'],
      ['When was Modhera Sun Temple built?', 'In 1026-27, under the Solanki king Bhima I.'],
      ['Can I visit Patan and Modhera in one day?', 'Yes, as a full day trip from Ahmedabad.'],
    ],
    related: [['Ahmedabad', gj('ahmedabad')], ['Abhaneri stepwell', '/destinations/rajasthan/abhaneri-chand-baori/'], heritage, photo],
  }),
  pl({
    slug: 'champaner', category: 'Heritage', where: 'Champaner', geo: [22.4864, 73.5376], journeys: 'Champaner',
    name: 'Champaner-Pavagadh',
    title: 'Champaner-Pavagadh: a sultan’s city below a holy hill',
    seoTitle: 'Champaner-Pavagadh: UNESCO Site Guide',
    description: 'Champaner-Pavagadh Archaeological Park: Jami Masjid, the ruined city and the hilltop Kalika Mata temple, with how to visit from Vadodara or Ahmedabad.',
    kicker: 'UNESCO archaeological park', image: 'g-colonnade.jpg',
    sub: 'Mosques and walls of a 15th-century capital, below a pilgrim hill.',
    answer: ['What is Champaner-Pavagadh?', 'Champaner-Pavagadh is a UNESCO World Heritage archaeological park in central Gujarat: the remains of a 15th and 16th-century capital, with superb mosques such as the Jami Masjid, below Pavagadh hill and its Kalika Mata temple. It is about an hour from Vadodara and rarely crowded.'],
    facts: [['Type', 'UNESCO World Heritage, 2004'], ['From Vadodara', 'About 1 hour'], ['Time needed', 'Half to a full day'], ['Highlights', 'Jami Masjid, city walls, Pavagadh hill'], ['Best time', 'November to February'], ['Good for', 'Architecture, quiet heritage']],
    sections: [
      { h: 'What to see', list: [
        ['Jami Masjid', 'A great mosque blending Islamic and Gujarati Hindu and Jain building traditions, with carved minarets and balconies.'],
        ['Other mosques', 'Kevda, Nagina and others, scattered in the countryside.'],
        ['Pavagadh hill', 'A pilgrimage to the Kalika Mata temple at the summit, with a ropeway part of the way.'],
      ] },
    ],
    tip: 'Visit on a weekday. On festival days and weekends, the hill fills with pilgrims, but the mosques below stay quiet.',
    faqs: [
      ['When did Champaner become a World Heritage Site?', 'In 2004.'],
      ['How far is Champaner from Vadodara?', 'About an hour by road.'],
      ['Can I combine Champaner with tribal Gujarat?', 'Yes. It fits naturally on the way to Chhota Udepur and the tribal fairs of eastern Gujarat.'],
    ],
    related: [['Ahmedabad', gj('ahmedabad')], ['Gujarat itinerary', gj('itinerary')], heritage, fest],
  }),
  pl({
    slug: 'dholavira', category: 'Kutch', where: 'Dholavira', geo: [23.887, 70.2134], journeys: 'Dholavira',
    name: 'Dholavira',
    title: 'Dholavira: a Harappan city on the edge of the Rann',
    seoTitle: 'Dholavira Harappan Site, Kutch: Visiting Guide',
    description: 'Dholavira, a UNESCO-listed Harappan city on an island in the Great Rann of Kutch: its reservoirs, citadel and signboard, and how to visit.',
    kicker: 'Indus Valley Civilisation', image: 'rann.jpg',
    sub: 'One of the great cities of the Indus Valley Civilisation, on an island in the Rann.',
    answer: ['Is Dholavira worth visiting?', 'Yes, for anyone interested in ancient history. Dholavira is one of the largest Harappan cities in India, inhabited for well over a thousand years from around 3000 BCE, and a UNESCO World Heritage Site since 2021. Its stone reservoirs and planned citadel stand on an island in the Great Rann.'],
    facts: [['Type', 'Harappan city, UNESCO World Heritage 2021'], ['Where', 'Khadir island, Great Rann of Kutch'], ['From Bhuj', 'About 4 to 5 hours'], ['Time needed', 'Half a day on site, plus a night nearby'], ['Best time', 'November to February'], ['Highlights', 'Reservoirs, citadel, museum']],
    sections: [
      { h: 'What to see', list: [
        ['Water system', 'Stone-cut reservoirs and channels that stored rain in a desert, the city’s most remarkable feature.'],
        ['Citadel and town', 'A planned layout of citadel, middle town and lower town.'],
        ['Museum', 'Finds from the site, including seals and pottery.'],
        ['The Rann', 'Drive out onto the salt flats near the site at sunset.'],
      ] },
    ],
    tip: 'Stay a night nearby. The drive is long, and the Rann around Dholavira is beautiful and empty at dawn and dusk.',
    faqs: [
      ['How old is Dholavira?', 'It was occupied from around 3000 BCE for well over a thousand years.'],
      ['How far is Dholavira from Bhuj?', 'About 4 to 5 hours by road.'],
      ['When did Dholavira become a World Heritage Site?', 'In 2021.'],
    ],
    related: [['Rann of Kutch and Bhuj', gj('rann-of-kutch')], heritage, ['Gujarat itinerary', gj('itinerary')], journeys],
  }),
];

const gujaratPlan: Guide[] = [
  g({
    slug: 'places-to-visit', name: 'Places to visit in Gujarat',
    title: 'Places to visit in Gujarat: Kutch, heritage and tribal fairs',
    seoTitle: 'Places to Visit in Gujarat: A Tour Leader’s Guide',
    description: 'The best places to visit in Gujarat: the Rann of Kutch, Bhuj’s craft villages, the Little Rann, Ahmedabad, Rani ki Vav, Modhera, Champaner and Dholavira.',
    kicker: 'Where to go', image: 'g-saltpans.jpg',
    sub: 'Salt deserts, craft villages, stepwells, sun temples and tribal fairs.',
    answer: ['What are the best places to visit in Gujarat?', 'The Great Rann of Kutch and the craft villages around Bhuj, the wild ass of the Little Rann, Ahmedabad’s old city, the stepwell at Patan and Sun Temple at Modhera, Champaner and the Harappan city of Dholavira. In winter, add a tribal fair in eastern Gujarat.'],
    facts: [['Desert', 'Great and Little Rann'], ['Crafts', 'Bhuj and Kutch villages'], ['Heritage', 'Ahmedabad, Patan, Modhera, Champaner, Dholavira'], ['Culture', 'Tribal fairs in winter'], ['Days needed', '10 to 14'], ['Season', 'November to February']],
    sections: [],
    faqs: [
      ['How many days do I need for Gujarat?', 'Ten to fourteen days for Ahmedabad, the heritage sites and Kutch.'],
      ['When is the best time to visit Gujarat?', 'November to February, when the Rann is white, the birds are in and the fairs take place.'],
      ['Can I combine Gujarat with Rajasthan?', 'Yes, easily, through Udaipur and Dungarpur, as DV’s Gujarat journey does.'],
    ],
    related: [['Gujarat itinerary', gj('itinerary')], ['Gujarat guide', G], culture, journeys],
  }),
  g({
    slug: 'itinerary', name: 'Gujarat itinerary',
    title: 'Gujarat itinerary: 10 and 14 days',
    seoTitle: 'Gujarat Itinerary: 10 and 14 Day Routes',
    description: 'Gujarat itineraries for 10 and 14 days: Ahmedabad, Patan and Modhera, the Little Rann, Bhuj and the Great Rann, Dholavira and tribal Gujarat.',
    kicker: 'Plan your route', image: 'gujarat-fair.jpg',
    sub: 'From the old city of Ahmedabad to the white Rann and back.',
    answer: ['What is a good Gujarat itinerary?', 'For 10 days: two nights in Ahmedabad, a day at Patan and Modhera, two nights in the Little Rann, and four nights around Bhuj and the Great Rann. For 14 days, add Dholavira and either Champaner and the tribal east, or a link into Rajasthan through Dungarpur and Udaipur.'],
    facts: [['Gateway', 'Ahmedabad'], ['Core', 'Patan, Little Rann, Bhuj, Great Rann'], ['Add', 'Dholavira, Champaner, tribal fairs'], ['Transport', 'Car with driver'], ['Season', 'November to February'], ['Planned by', 'DV, on request']],
    sections: [
      { h: '10 days', list: [
        ['Days 1 to 2', 'Ahmedabad: old city walk, Adalaj, Sabarmati Ashram.'],
        ['Day 3', 'Patan and Modhera on the way to the Little Rann.'],
        ['Days 4 to 5', 'Little Rann: wild ass, birds, salt pans.'],
        ['Days 6 to 9', 'Bhuj, the craft villages and a night near the white Rann.'],
        ['Day 10', 'Fly out from Bhuj, or drive back to Ahmedabad.'],
      ] },
      { h: '14 days', p: ['Add a night near Dholavira, and either Champaner with the tribal villages of eastern Gujarat (ideal around a winter fair), or continue into Rajasthan via Dungarpur and Udaipur.'] },
    ],
    tip: 'Time Kutch around the full moon if you can. A white Rann under a full moon is one of India’s great sights.',
    faqs: [
      ['Is 7 days enough for Gujarat?', 'A week covers Ahmedabad and Kutch at a fast pace; ten days is more comfortable.'],
      ['How far is Bhuj from Ahmedabad?', 'About 6 to 7 hours by road; there are also flights to Bhuj.'],
      ['Can I add Udaipur to a Gujarat trip?', 'Yes. Udaipur is about 4 to 5 hours from Ahmedabad by road.'],
    ],
    related: [['Places to visit in Gujarat', gj('places-to-visit')], ['Udaipur guide', '/destinations/udaipur/'], journeys, fest],
  }),
];

export const gujaratSet: GuideSet = { key: 'gujarat', name: 'Gujarat', base: G, type: 'State', plan: gujaratPlan, places: gujaratPlaces, categories: ['Kutch', 'Heritage'] };

export const regionSets = [ladakhSet, keralaSet, varanasiSet, gujaratSet];
