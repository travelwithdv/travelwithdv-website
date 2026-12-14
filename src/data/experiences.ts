// Experiences and services led by DV. Route and stop facts come from DV (14 Dec 2026); everything else is general, verifiable information.
import { site } from './site';
import { campImg } from './camp';

export interface Experience {
  slug: string;
  path: string;
  kind: 'walk' | 'trek' | 'service';
  name: string;
  title: string;
  seoTitle: string;
  description: string;
  kicker: string;
  image: string;
  sub: string;
  intro: string[];
  facts: [string, string][];
  sections: { h: string; p?: string[]; list?: [string, string][] }[];
  stops?: [string, string][];
  faqs: [string, string][];
  related: [string, string][];
  wa: string;
}

const dvLine = 'Led by Digvijay Singh Jagat (DV), a tour leader from Udaipur with an All India guide licence from the Ministry of Tourism and six years as President of the Guide Association of Udaipur.';

export const experiences: Experience[] = [
  {
    slug: 'udaipur-heritage-walk',
    path: '/experiences/udaipur-heritage-walk/',
    kind: 'walk',
    name: 'Udaipur Heritage Walk',
    title: 'Udaipur heritage walk through the old city',
    seoTitle: 'Udaipur Heritage Walk: Old City Walking Tour with DV',
    description: 'A private heritage walk through Udaipur’s old city with a licensed local guide: Ghanta Ghar, City Palace, Jadiyon ki Ol, Ganesh Ghati and Chandpole to Jagdish Chowk.',
    kicker: 'Walking the old city',
    image: 'rajasthan.jpg',
    sub: 'From the clock tower to the City Palace and down to the lake, through the lanes most visitors drive past.',
    intro: [
      'Udaipur’s old city is best understood on foot. The lanes between the clock tower and the lake are too narrow for cars, and that is exactly where the city still lives: temple bells, jewellers bent over their work, washing on the ghats and tea on every corner.',
      `DV grew up with these lanes. ${dvLine} On this walk he shows you how the old city fits together, from the royal palace on the ridge to the neighbourhoods that served it.`,
    ],
    facts: [
      ['Route', 'Ghanta Ghar, City Palace, Jadiyon ki Ol, Ganesh Ghati, Chandpole, Jagdish Chowk'],
      ['Format', 'Private walk, just you and your group'],
      ['Best time', 'Early morning or late afternoon, when the lanes are cooler and the light is soft'],
      ['Good for', 'First-time visitors, photographers, history lovers'],
      ['Guide', 'DV, licensed by the Ministry of Tourism'],
      ['Book', `WhatsApp ${site.phone}`],
    ],
    stops: [
      ['Ghanta Ghar', 'The old city’s clock tower and busiest crossroads, where the bazaars meet. The walk begins here among the spice, sweet and textile shops.'],
      ['City Palace', 'The great palace of the Mewar rulers rising above Lake Pichola. DV explains how the palace grew over centuries and what the city around it was built to serve.'],
      ['Jadiyon ki Ol', 'A narrow lane of craftsmen’s workshops near the palace, where the walk slows down to watch traditional skills still being practised.'],
      ['Ganesh Ghati', 'A steep old lane named for its Ganesh shrine, linking the palace hill to the neighbourhoods below.'],
      ['Chandpole', 'The old gate and bridge on the edge of Lake Pichola, with views across the water to the ghats and havelis.'],
      ['Jagdish Chowk', 'The square below the 17th-century Jagdish Temple, the old city’s spiritual heart, where the walk ends among temple steps and miniature-painting studios.'],
    ],
    sections: [
      { h: 'Why walk with DV', list: [
        ['Local, licensed and accountable', 'A guide from Udaipur with an All India licence, not a script read from a phone.'],
        ['Stories, not just dates', 'Who built what, who lived where, and why the lanes run the way they do.'],
        ['A photographer’s timing', 'DV has led photography tours since 2004, so the route is timed for light and life on the street.'],
        ['Respectful access', 'Years of friendships in the old city mean warmer welcomes at workshops and shrines.'],
      ] },
      { h: 'Add-ons', p: ['Pair the walk with the City Palace museum, a sunset boat on Lake Pichola, the Udaipur food walk the next morning, or a day trip to Eklingji and Nagda.'] },
    ],
    faqs: [
      ['What does the Udaipur heritage walk cover?', 'The old city route from Ghanta Ghar (the clock tower) to the City Palace, through Jadiyon ki Ol and Ganesh Ghati, and on via Chandpole to Jagdish Chowk below the Jagdish Temple.'],
      ['Who leads the walk?', dvLine],
      ['When is the best time for a heritage walk in Udaipur?', 'Early morning or late afternoon. The lanes are cooler, the light is better for photographs, and the old city is at its liveliest. October to March is the most comfortable season.'],
      ['Is the walk private?', 'Yes. It is just you and the people you are travelling with, at your pace.'],
      ['Can photographers join?', 'Yes. The walk is planned around light and street life, and DV is a photography tour leader.'],
      ['How do I book?', `Message DV on WhatsApp at ${site.phone} with your date and group size, or use the enquiry form below.`],
    ],
    related: [['Udaipur food walk', '/experiences/udaipur-food-walk/'], ['Private guide in Udaipur', '/experiences/udaipur-private-guide/'], ['Udaipur travel guide', '/destinations/udaipur/']],
    wa: 'Hello DV, I would like to book the Udaipur heritage walk. Date: , people: ',
  },
  {
    slug: 'udaipur-food-walk',
    path: '/experiences/udaipur-food-walk/',
    kind: 'walk',
    name: 'Udaipur Food Walk',
    title: 'Udaipur food walk: seven breakfast stops',
    seoTitle: 'Udaipur Food Walk: 7 Local Breakfast Stops with DV',
    description: 'A morning food walk in Udaipur with a local guide: seven of the city’s favourite breakfast stops, from hot kachori and poha to fresh jalebi and masala chai.',
    kicker: 'Breakfast like a local',
    image: 'smiles.jpg',
    sub: 'Seven breakfast stops, one hungry morning, and the stories behind the city’s favourite street food.',
    intro: [
      'Udaipur wakes up hungry. Long before the palaces open, the city is queuing at tiny counters for kachori straight from the oil, poha with sev and lemon, jalebi coiled into hot syrup and endless glasses of chai.',
      `On this morning walk DV takes you to seven breakfast stops that locals swear by, the kind with no sign and a crowd outside. ${dvLine}`,
    ],
    facts: [
      ['Stops', 'Seven local breakfast points'],
      ['Time', 'Morning, when breakfast is freshest'],
      ['Format', 'Private walk, at your pace'],
      ['Diet', 'Mostly vegetarian, as most Udaipur breakfast is; tell us about allergies'],
      ['Guide', 'DV, a local from Udaipur'],
      ['Book', `WhatsApp ${site.phone}`],
    ],
    sections: [
      { h: 'What you might taste', list: [
        ['Kachori', 'Flaky fried pastry stuffed with spiced lentils or onion, a Rajasthani breakfast staple.'],
        ['Poha', 'Flattened rice cooked with turmeric, peanuts and curry leaves, topped with sev and lemon.'],
        ['Mirchi vada', 'Large green chillies stuffed with spiced potato, battered and fried.'],
        ['Jalebi', 'Spirals of batter fried and soaked in syrup, best eaten hot.'],
        ['Samosa and chutneys', 'The classic, with sweet and green chutneys.'],
        ['Lassi and chai', 'Thick sweet lassi in clay cups, and masala chai to finish.'],
      ] },
      { h: 'Why a food walk with a local', p: ['The best breakfast in Udaipur is not in a guidebook. It is in counters that sell out by mid-morning and families who have made the same dish for generations. DV knows which ones are clean, which are best, and what to order at each, so you can eat with confidence.'] },
    ],
    faqs: [
      ['What is the Udaipur food walk?', 'A guided morning walk to seven of Udaipur’s favourite local breakfast stops, tasting dishes such as kachori, poha, mirchi vada, jalebi, lassi and chai.'],
      ['Is the food safe for international travellers?', 'DV chooses busy, trusted stops where food is cooked fresh in front of you. Tell us about allergies or a sensitive stomach and the stops are adjusted.'],
      ['Is it vegetarian?', 'Mostly, yes. Traditional Udaipur breakfast is largely vegetarian.'],
      ['When does it start?', 'In the morning, when breakfast is freshest. The exact time is agreed when you book.'],
      ['Can I combine it with the heritage walk?', 'Yes. Many guests do the food walk one morning and the heritage walk the next, or combine both in one long morning.'],
      ['How do I book?', `WhatsApp DV at ${site.phone} with your date and group size.`],
    ],
    related: [['Udaipur heritage walk', '/experiences/udaipur-heritage-walk/'], ['Private guide in Udaipur', '/experiences/udaipur-private-guide/'], ['Udaipur travel guide', '/destinations/udaipur/']],
    wa: 'Hello DV, I would like to book the Udaipur food walk. Date: , people: ',
  },
  {
    slug: 'treks-near-udaipur',
    path: '/experiences/treks-near-udaipur/',
    kind: 'trek',
    name: 'Treks near Udaipur',
    title: 'Treks near Udaipur in the Aravalli hills',
    seoTitle: 'Treks near Udaipur: Jagat, Kumbhalgarh and Eklingji with DV',
    description: 'Guided treks near Udaipur in the Aravalli hills: Sajjanbagh Camp at Jagat, a trek near Kumbhalgarh and a trek near Eklingji, led by DV, a trekking and camping enthusiast.',
    kicker: 'Into the Aravallis',
    image: campImg('farm-walk'),
    sub: 'Village trails, hill forts and temple country, an easy drive from the City of Lakes.',
    intro: [
      'Udaipur sits in a ring of hills, and most visitors never leave the lake. The Aravallis around the city are some of the oldest mountains on earth: low, rocky ridges with farming villages, forest patches, old temples and wide views over Mewar.',
      `DV has walked these hills for years; his love of trekking and camping is the reason he started Sajjanbagh Camp. ${dvLine}`,
    ],
    facts: [
      ['Treks', 'Sajjanbagh Camp at Jagat, near Kumbhalgarh, near Eklingji'],
      ['Terrain', 'Aravalli hills: village tracks, rocky ridges, farmland'],
      ['Season', 'October to March is most comfortable'],
      ['Format', 'Private, with transport from Udaipur'],
      ['Leader', 'DV, founder of Sajjanbagh Camp'],
      ['Book', `WhatsApp ${site.phone}`],
    ],
    stops: [
      ['Sajjanbagh Camp, Jagat', 'Walk the fields and hills around DV’s own countryside camp in Jagat village, about an hour from Udaipur, and visit the 10th-century Ambika Mata temple. Can be combined with a night under canvas.'],
      ['Near Kumbhalgarh', 'Trails in the hills around Kumbhalgarh, the great Mewar fort with one of the longest continuous walls in the world.'],
      ['Near Eklingji', 'Hill country around Eklingji, the temple of Mewar’s guardian deity, a short drive north of Udaipur, with the ancient temples of Nagda nearby.'],
    ],
    sections: [
      { h: 'Who these treks suit', p: ['Walkers with reasonable fitness who want to see rural Rajasthan up close. Routes are adapted to your pace and the season; tell DV your experience and he will suggest the right trail.'] },
      { h: 'Combine with', p: ['A night at Sajjanbagh Camp, the Kumbhalgarh fort walls, or the temples of Eklingji and Nagda. Treks can also be added to any Rajasthan journey that passes through Udaipur.'] },
    ],
    faqs: [
      ['Where can I trek near Udaipur?', 'Three favourites are around Sajjanbagh Camp in Jagat village, in the hills near Kumbhalgarh, and near Eklingji north of Udaipur. All are in the Aravalli hills.'],
      ['Who leads the treks?', `DV (Digvijay Singh Jagat), who started Sajjanbagh Camp out of his love of trekking and camping. ${dvLine}`],
      ['When is the best season for trekking near Udaipur?', 'October to March, when days are pleasant and nights cool. Summer is very hot; the monsoon turns the hills green but trails can be slippery.'],
      ['Can I stay overnight?', 'Yes. The Jagat trek pairs naturally with a night at Sajjanbagh Camp, with tents or open-air cots and a bonfire dinner.'],
      ['How fit do I need to be?', 'Reasonably fit for a few hours of walking on uneven ground. Routes are adjusted to your group.'],
      ['How do I book?', `WhatsApp DV at ${site.phone} with your dates and group size.`],
    ],
    related: [['Sajjanbagh Camp', '/sajjanbagh-camp-udaipur/'], ['Udaipur travel guide', '/destinations/udaipur/'], ['Rajasthan', '/destinations/rajasthan/']],
    wa: 'Hello DV, I am interested in a trek near Udaipur. Date: , people: ',
  },
  {
    slug: 'udaipur-private-guide',
    path: '/experiences/udaipur-private-guide/',
    kind: 'service',
    name: 'Private guide in Udaipur',
    title: 'Private tour guide in Udaipur and Rajasthan',
    seoTitle: 'Private Tour Guide in Udaipur and Rajasthan: DV, Licensed Guide',
    description: 'Hire a licensed private guide in Udaipur and Rajasthan: DV, guiding since 2004, past President of the Guide Association of Udaipur, for sightseeing, photography and day trips.',
    kicker: 'Day guiding',
    image: 'gavri.jpg',
    sub: 'A licensed local guide for a day, or a few: Udaipur’s palaces and lakes, Mewar’s forts and temples, and photography days.',
    intro: [
      'A good guide changes a city. Instead of reading plaques, you hear why a palace was built where it was, which lane has the best morning light, and what the procession in the street is celebrating.',
      'DV has guided in Udaipur since 2004. He holds an All India tourist guide licence from the Ministry of Tourism, served six years as President of the Guide Association of Udaipur and as Vice President of the Tourist Guide Federation of India, and has looked after more than 1,800 travellers, most of them from the USA.',
    ],
    facts: [
      ['Licence', 'All India tourist guide licence, Ministry of Tourism'],
      ['Guiding since', '2004'],
      ['Language', 'English'],
      ['Based in', 'Udaipur, Rajasthan'],
      ['Format', 'Half day, full day or multi-day, private'],
      ['Book', `WhatsApp ${site.phone}`],
    ],
    sections: [
      { h: 'Udaipur sightseeing with a guide', list: [
        ['City Palace and Lake Pichola', 'The palace complex, its courtyards and museum, and a boat at sunset.'],
        ['Jagdish Temple and the old city', 'The 17th-century temple and the lanes around it; see the heritage walk.'],
        ['Saheliyon ki Bari', 'The garden of the maids of honour, with fountains and lotus pools.'],
        ['Bagore ki Haveli and Gangaur Ghat', 'A restored haveli on the lake and the ghat beside it.'],
        ['Sajjangarh (Monsoon Palace)', 'The hilltop palace above the city, best at sunset.'],
        ['Fateh Sagar Lake', 'The city’s second great lake, lively in the evenings.'],
      ] },
      { h: 'Day trips from Udaipur', list: [
        ['Eklingji and Nagda', 'The Mewar rulers’ temple and the ancient carved temples nearby.'],
        ['Ranakpur', 'The marble Jain temple with its forest of carved pillars.'],
        ['Kumbhalgarh', 'The hill fort and its immense walls, often combined with Ranakpur.'],
        ['Chittorgarh', 'India’s largest fort, full of the stories of Mewar.'],
        ['Jagat and Sajjanbagh Camp', 'The 10th-century Ambika Mata temple and DV’s countryside camp.'],
      ] },
      { h: 'Photography guiding', p: ['DV has led photography tours since 2004, working with well-known photographers, media and gallery owners. A photography day is planned around light: where to be at sunrise, which ghat at golden hour, and how to photograph people with respect.'] },
      { h: 'Beyond Udaipur', p: ['DV also guides and leads across Rajasthan and the rest of India. For multi-day travel see the journeys, or ask about a guide for a specific city.'] },
    ],
    faqs: [
      ['Who is the best licensed guide in Udaipur?', 'Choose a guide with an official licence, long local experience and real references. DV holds an All India tourist guide licence from the Ministry of Tourism, has guided since 2004, and served six years as President of the Guide Association of Udaipur.'],
      ['How do I hire a private guide in Udaipur?', `Message DV on WhatsApp at ${site.phone} or email ${site.email} with your dates, group size and interests.`],
      ['What can I see in one day in Udaipur with a guide?', 'A classic day covers the City Palace, Jagdish Temple and the old city, Saheliyon ki Bari, and a sunset boat on Lake Pichola or the view from Sajjangarh.'],
      ['Do you guide day trips from Udaipur?', 'Yes: Eklingji and Nagda, Ranakpur, Kumbhalgarh, Chittorgarh and Jagat are the most popular.'],
      ['Do you offer photography guiding?', 'Yes. DV is a photography tour leader and plans the day around light and street life.'],
      ['Which language do you guide in?', 'English.'],
    ],
    related: [['Udaipur heritage walk', '/experiences/udaipur-heritage-walk/'], ['Photography tours in India', '/photography-tours-india/'], ['About DV', '/about/']],
    wa: 'Hello DV, I would like to book you as a guide in Udaipur. Dates: , people: ',
  },
];

export const tourLeader: Experience = {
  slug: 'tour-leader-india',
  path: '/tour-leader-india/',
  kind: 'service',
  name: 'Tour leader and trip planner in India',
  title: 'Tour leader, organiser and trip planner in India',
  seoTitle: 'Tour Leader and Trip Planner in India, Rajasthan and Udaipur | DV',
  description: 'Private trip planning and tour leadership in India by DV: licensed tour leader from Udaipur since 2004, 1,800+ travellers, photography, heritage, cultural and wildlife journeys.',
  kicker: 'Planned and led by DV',
  image: 'camel-sunset.jpg',
  sub: 'One person who plans the route, books the right places, and stays with you from the first message to the last goodbye.',
  intro: [
    'Most trips to India are sold by agencies and run by whoever is free that week. Travel with DV works differently: one experienced tour leader designs your route, organises every booking, manages the journey on the ground and, when you want, leads it in person.',
    'DV (Digvijay Singh Jagat) has worked in Indian travel since 2004. He studied Tourism (MBA, FMS Udaipur), holds an All India tourist guide licence from the Ministry of Tourism, served six years as President of the Guide Association of Udaipur and as Vice President of the Tourist Guide Federation of India, and has looked after more than 1,800 travellers, most of them from the USA.',
  ],
  facts: [
    ['Experience', 'In travel since 2004; independent since 2012'],
    ['Travellers', '1,800+, mostly from the USA'],
    ['Licence', 'All India tourist guide licence, Ministry of Tourism'],
    ['Base', 'Udaipur, Rajasthan'],
    ['Specialities', 'Photography, heritage, cultural, wildlife, festival travel'],
    ['Contact', `WhatsApp ${site.phone}`],
  ],
  sections: [
    { h: 'What DV does for you', list: [
      ['Trip planner', 'Listens to what you want, then designs a route that fits your dates, pace and interests. No templates.'],
      ['Tour organiser', 'Books hotels, drivers, trains, safaris, permits and local guides, and checks each one.'],
      ['Tour manager', 'Stays your single point of contact on WhatsApp and email throughout the trip, and fixes problems before you notice them.'],
      ['Tour leader', 'Leads small groups and photography tours in person, as he has since 2004.'],
    ] },
    { h: 'Why travellers choose DV', list: [
      ['Accountability', 'You deal with the person who designed your trip, not a call centre.'],
      ['Credentials', 'Licensed by the Ministry of Tourism, and trusted by fellow guides to lead their associations.'],
      ['Depth', 'Rajasthan and Udaipur are home; Ladakh, Kerala, Varanasi, Gujarat, Odisha and the North East are long familiar.'],
      ['A photographer’s eye', 'Routes timed for light, festivals and the right moment.'],
    ] },
    { h: 'Where to start', p: ['Browse the journeys for ideas, read about the travel styles, or simply send a message with your dates and what India means to you. DV replies personally with a draft route.'] },
  ],
  faqs: [
    ['How do I choose the best tour leader or trip planner for India?', 'Look for long experience, an official licence, real references and one accountable person. DV has worked in travel since 2004, holds an All India guide licence from the Ministry of Tourism, and has looked after more than 1,800 travellers.'],
    ['Is Travel with DV a travel agency?', 'Travel with DV is DV’s own private travel service. He plans and organises journeys end to end, like a specialist agency, but you deal with him directly.'],
    ['Can DV plan a trip to Rajasthan and Udaipur?', 'Yes. Udaipur is his home and Rajasthan his speciality, from palaces and forts to desert villages, camel fairs and tiger country.'],
    ['Does DV lead tours personally?', 'Yes, on request. He has led photography and cultural tours since 2004 and can lead your group in person.'],
    ['Do you plan trips for travellers from the USA?', 'Yes. Most of DV’s travellers come from the USA, so he is used to planning around long flights, jet lag and US holidays.'],
    ['How do I start planning?', `WhatsApp ${site.phone} or email ${site.email} with your dates, group size and interests.`],
  ],
  related: [['All journeys', '/journeys/'], ['About DV', '/about/'], ['Photography tours', '/photography-tours-india/'], ['Rajasthan', '/destinations/rajasthan/']],
  wa: 'Hello DV, I would like help planning a trip to India. Dates: , people: ',
};

export const allExperiences = [...experiences, tourLeader];
