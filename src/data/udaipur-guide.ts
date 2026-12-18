// Udaipur travel guide: places to visit and trip-planning guides, in the spirit of a local city guide.
// Original copy. Only general, verifiable facts: no entry fees, opening hours, prices or dated events,
// because those change. Distances and drive times are approximate and say so.
import { site } from './site';

export type Section = { h: string; p?: string[]; list?: [string, string][] };
export type PlaceCategory = string;

export interface Guide {
  slug: string;
  kind: 'place' | 'guide';
  category?: PlaceCategory;
  name: string;
  title: string;
  seoTitle: string;
  description: string;
  kicker: string;
  image: string;
  sub: string;
  /** Answer-first block under the hero: [question, 40-60 word answer]. */
  answer: [string, string];
  facts: [string, string][];
  sections: Section[];
  /** A practical tip in DV's voice. */
  tip?: string;
  faqs: [string, string][];
  related: [string, string][];
  /** Coordinates for TouristAttraction schema (places only, approximate). */
  geo?: [number, number];
  /** City or town the place is in, when it differs from the guide's region. */
  where?: string;
  /** Regex matched against journey routes, to list journeys that include this place. */
  journeys?: string;
}

export interface GuideSet { key: string; name: string; base: string; type: 'City' | 'State'; plan: Guide[]; places: Guide[]; categories: string[]; /** Extra hub entries that live in another guide: [category, name, url, line]. */ extra?: [string, string, string, string][] }
export const setPath = (set: GuideSet, slug: string) => `${set.base}${slug}/`;

export const UPDATED = '2026-12-18';
export const guideBase = '/destinations/udaipur/';
export const guidePath = (slug: string) => `${guideBase}${slug}/`;
const p = guidePath;

const walk: [string, string] = ['Udaipur heritage walk', '/experiences/udaipur-heritage-walk/'];
const food: [string, string] = ['Udaipur food walk', '/experiences/udaipur-food-walk/'];
const guide: [string, string] = ['Private guide in Udaipur', '/experiences/udaipur-private-guide/'];
const camp: [string, string] = ['Sajjanbagh Camp near Udaipur', '/sajjanbagh-camp-udaipur/'];
const places: [string, string] = ['Places to visit in Udaipur', p('places-to-visit')];
const itin: [string, string] = ['Udaipur itinerary', p('itinerary')];
const trips: [string, string] = ['Day trips from Udaipur', p('day-trips')];
const photo: [string, string] = ['Photo spots in Udaipur', p('photo-spots')];
const hub: [string, string] = ['Udaipur travel guide', guideBase];

// ---------------------------------------------------------------- places

export const placeGuides: Guide[] = [
  {
    slug: 'city-palace', kind: 'place', journeys: 'Udaipur', category: 'Palaces and forts', geo: [24.5764, 73.6835],
    name: 'City Palace',
    title: 'City Palace, Udaipur: a local guide’s visit',
    seoTitle: 'City Palace Udaipur: History, What to See, Tips',
    description: 'City Palace Udaipur explained by a local guide: its history, the courtyards and rooms not to miss, how long to allow and the best time to visit.',
    kicker: 'Palace of the Mewar rulers', image: 'rajasthan.jpg',
    sub: 'Four centuries of Mewar history stacked on a ridge above Lake Pichola.',
    answer: ['Is the City Palace in Udaipur worth visiting?', 'Yes. The City Palace is the heart of Udaipur and the best single place to understand the Mewar dynasty. Begun in 1559 by Maharana Udai Singh II and added to by his successors, it is a maze of courtyards, painted rooms and balconies over Lake Pichola. Allow two to three hours.'],
    facts: [['Type', 'Royal palace complex and museum'], ['Where', 'East bank of Lake Pichola, in the old city'], ['Time needed', '2 to 3 hours'], ['Best time', 'First thing in the morning, before the tour groups'], ['Good for', 'History, architecture, photography'], ['Nearby', 'Jagdish Temple, Lake Pichola boats, Bagore ki Haveli']],
    sections: [
      { h: 'A short history', p: [
        'When Maharana Udai Singh II moved the Mewar capital away from Chittorgarh in the 16th century, he chose a ridge above Lake Pichola for his new palace. Work began in 1559, and over the next four hundred years each ruler added his own wing, courtyard or tower. The result is not one building but many, joined so smoothly that it reads as a single wall of white and gold from the lake.',
        'Part of the palace is still home to the family of the former rulers, and part is a museum. Walking through it is the quickest way to understand why Udaipur looks the way it does.',
      ] },
      { h: 'What to see inside', list: [
        ['Mor Chowk', 'The peacock courtyard, with glass mosaic peacocks set into the walls. Its fine detail rewards a slow look.'],
        ['Badi Mahal', 'A garden courtyard built high on the natural rock, with trees growing at what feels like the top of the palace.'],
        ['Zenana Mahal', 'The former women’s quarters, with painted walls and latticed windows.'],
        ['Painted and mirrored rooms', 'Miniature paintings, inlaid glass and coloured windows that show how the court lived.'],
        ['The balconies', 'Views over Lake Pichola, the Lake Palace and Jag Mandir, and the old city rooftops.'],
      ] },
      { h: 'Planning your visit', p: [
        'Tickets are sold at the palace gates; prices and hours change, so check on the day or ask DV when you plan. Go early: by late morning the narrow staircases fill with groups. Wear comfortable shoes, because there are many steps, and allow time afterwards for a boat on Lake Pichola, which leaves from inside the palace grounds.',
      ] },
    ],
    tip: 'Start at opening time and walk the route in reverse of the crowd where you can. The courtyards are quietest, and the light through the coloured windows is at its best, in the first hour.',
    faqs: [
      ['Who built the City Palace in Udaipur?', 'Maharana Udai Singh II began it in 1559, and later Maharanas of Mewar added to it over roughly four centuries.'],
      ['How long do I need at the City Palace?', 'Two to three hours for the museum and courtyards. Add an hour if you take a boat on Lake Pichola from the palace jetty.'],
      ['Can I take photographs inside the City Palace?', 'Photography is generally allowed in the museum, sometimes with a camera ticket. Rules change, so check at the gate.'],
    ],
    related: [walk, ['Lake Pichola', p('lake-pichola')], ['Jagdish Temple', p('jagdish-temple')], itin],
  },
  {
    slug: 'lake-pichola', kind: 'place', journeys: 'Udaipur', category: 'Lakes and ghats', geo: [24.572, 73.679],
    name: 'Lake Pichola',
    title: 'Lake Pichola, Udaipur: boats, islands and views',
    seoTitle: 'Lake Pichola Udaipur: Boat Ride, Islands and Views',
    description: 'Lake Pichola guide from a Udaipur local: its history, the Lake Palace and Jag Mandir islands, the best boat ride timing and where to watch sunset.',
    kicker: 'The lake that made the city', image: 'camel-sunset.jpg',
    sub: 'The oldest of Udaipur’s lakes, with palaces floating on its islands.',
    answer: ['What is special about Lake Pichola?', 'Lake Pichola is the lake Udaipur was built around. Created in 1362 and enlarged by Maharana Udai Singh II, it holds two island palaces, the Lake Palace and Jag Mandir, and is ringed by ghats, temples and havelis. A boat ride at sunset is the classic Udaipur experience.'],
    facts: [['Type', 'Historic man-made lake'], ['Where', 'West side of the old city, below the City Palace'], ['Time needed', '1 hour for a boat ride; longer to walk the ghats'], ['Best time', 'The hour before sunset'], ['Good for', 'Everyone, especially photographers'], ['Nearby', 'City Palace, Ambrai Ghat, Gangaur Ghat']],
    sections: [
      { h: 'History of Lake Pichola', p: [
        'The lake takes its name from the village of Picholi. It was first dammed in 1362, according to local history by a grain trader known as Pichhu Banjara, so that bullock caravans could cross. Two centuries later Maharana Udai Singh II enlarged it and built his new capital on its eastern shore. Without Pichola there would be no Udaipur.',
      ] },
      { h: 'The islands', list: [
        ['Jag Niwas, the Lake Palace', 'Built in the 1740s as a royal summer palace, now a hotel. It is the white palace that seems to float in the middle of the lake.'],
        ['Jag Mandir', 'A 17th-century island palace of the Mewar rulers, remembered as the place where the Mughal prince Khurram, later Shah Jahan, was given refuge. Boats usually stop here.'],
      ] },
      { h: 'Taking a boat', p: [
        'Boats run from jetties at the City Palace and elsewhere on the lake. Sunset boats are the most popular and fill up in the cool season, so book ahead if your dates are fixed. Water levels depend on the monsoon: after a good rain the lake is full from September; in a dry year it can be low by early summer.',
      ] },
      { h: 'Where to watch from the shore', p: [
        'Ambrai Ghat, on the far side from the palace, gives the classic view of the City Palace across the water. Gangaur Ghat and the rooftops around Lal Ghat look the other way, towards the hills and Jag Mandir.',
      ] },
    ],
    tip: 'Take the boat an hour before sunset, then walk to Ambrai Ghat for the last light on the palace. You get both views in one evening.',
    faqs: [
      ['Who built Lake Pichola?', 'It was first created in 1362, traditionally credited to a grain trader called Pichhu Banjara, and was enlarged in the 16th century by Maharana Udai Singh II.'],
      ['When is the best time for a boat ride on Lake Pichola?', 'The hour before sunset. Between September and March the light is warm and the weather is comfortable.'],
      ['Can I visit the Lake Palace?', 'The Lake Palace is a hotel, so access is usually for guests or by restaurant reservation. Jag Mandir is easier to visit by boat.'],
    ],
    related: [['City Palace', p('city-palace')], ['The ghats of Udaipur', p('ghats-of-udaipur')], photo, hub],
  },
  {
    slug: 'jagdish-temple', kind: 'place', category: 'Temples', geo: [24.5797, 73.6838],
    name: 'Jagdish Temple',
    title: 'Jagdish Temple, Udaipur: the old city’s spiritual heart',
    seoTitle: 'Jagdish Temple Udaipur: History and Visiting Tips',
    description: 'Jagdish Temple Udaipur, built in 1651: its history, the carvings to look for, temple etiquette and the best time to visit, from a local guide.',
    kicker: 'Temple of Vishnu', image: 'g-colonnade.jpg',
    sub: 'A 17th-century temple of Vishnu at the top of the old city’s busiest street.',
    answer: ['Why visit Jagdish Temple in Udaipur?', 'Jagdish Temple is the main temple of Udaipur’s old city, built in 1651 by Maharana Jagat Singh I and dedicated to Vishnu as Jagannath, lord of the universe. Its carved walls, brass Garuda and steady stream of worshippers make it a short, rewarding stop near the City Palace.'],
    facts: [['Type', 'Hindu temple, in active worship'], ['Where', 'Jagdish Chowk, a short walk from the City Palace'], ['Time needed', '30 to 45 minutes'], ['Best time', 'Early morning or the evening aarti'], ['Dress', 'Shoulders and knees covered; shoes off at the door'], ['Nearby', 'City Palace, Bagore ki Haveli, Gangaur Ghat']],
    sections: [
      { h: 'History', p: [
        'Maharana Jagat Singh I completed the temple in 1651, and it has been in daily worship ever since. Its tall spire rises above the rooftops of the old city and can be seen from the lake. A broad flight of steps, flanked by stone elephants, leads up from the street.',
      ] },
      { h: 'What to look for', list: [
        ['The carved walls', 'Bands of dancers, musicians, elephants and riders cover the outer walls. Walk all the way round.'],
        ['Garuda', 'A brass image of Garuda, Vishnu’s eagle mount, faces the sanctum from his own small shrine.'],
        ['The black stone image', 'The main image of Vishnu as Jagannath sits in the inner sanctum, where photography is not permitted.'],
        ['The chowk below', 'The square and lanes around the temple are full of miniature-painting studios and small shops.'],
      ] },
      { h: 'Rath Yatra', p: [
        'Each year at Rath Yatra, usually in June or July by the lunar calendar, the deity is taken out on a chariot through the old city. It is one of the busiest and most joyful days in Udaipur.',
      ] },
    ],
    tip: 'Come for the early morning aarti, then walk down the hill to Gangaur Ghat while the lanes are still quiet.',
    faqs: [
      ['When was Jagdish Temple built?', 'It was completed in 1651 by Maharana Jagat Singh I.'],
      ['Which god is worshipped at Jagdish Temple?', 'Vishnu, as Jagannath, lord of the universe.'],
      ['Can I take photos inside Jagdish Temple?', 'Photography of the outer walls is usually fine. Do not photograph the inner sanctum, and ask before photographing worshippers.'],
    ],
    related: [walk, ['City Palace', p('city-palace')], ['Bagore ki Haveli', p('bagore-ki-haveli')], ['Festivals in Udaipur', p('festivals')]],
  },
  {
    slug: 'bagore-ki-haveli', kind: 'place', category: 'Palaces and forts', geo: [24.5803, 73.6826],
    name: 'Bagore ki Haveli',
    title: 'Bagore ki Haveli, Udaipur: museum and evening dance show',
    seoTitle: 'Bagore ki Haveli Udaipur: Museum and Dance Show',
    description: 'Bagore ki Haveli on Gangaur Ghat: an 18th-century mansion turned museum, with an evening Rajasthani folk dance show. Local tips on when to go.',
    kicker: 'A mansion on the water', image: 'moustache.jpg',
    sub: 'An 18th-century haveli on Gangaur Ghat, now a museum and the home of an evening folk show.',
    answer: ['What is Bagore ki Haveli known for?', 'Bagore ki Haveli is an 18th-century mansion on Gangaur Ghat, built by a prime minister of Mewar and now a museum of courtly life. It is best known for its evening show of Rajasthani folk dance and music, one of the most enjoyable cultural hours in Udaipur.'],
    facts: [['Type', 'Historic haveli, museum and cultural show'], ['Where', 'Gangaur Ghat, on Lake Pichola'], ['Time needed', '1 hour for the museum; about 1 hour for the show'], ['Best time', 'Late afternoon museum visit, then the evening show'], ['Good for', 'Families, culture lovers'], ['Nearby', 'Gangaur Ghat, Jagdish Temple']],
    sections: [
      { h: 'History', p: [
        'The haveli was built in the 18th century by Amar Chand Badwa, a prime minister of Mewar, and later passed to the royal family. Restored in recent decades, its many rooms, courtyards and balconies now hold displays of costume, household objects, puppets and painting.',
      ] },
      { h: 'The evening folk show', p: [
        'Most evenings the haveli courtyard hosts a programme of Rajasthani folk dance and music, often called Dharohar. Expect pot balancing, puppetry and the swirling skirts of ghoomar. Seats are unreserved, so arrive early in the busy season. Show times change with the season; check locally.',
      ] },
      { h: 'Make an evening of it', p: [
        'Combine the museum in the late afternoon, sunset on Gangaur Ghat, the folk show, and dinner on a rooftop near Lal Ghat. Everything is within a few minutes’ walk.',
      ] },
    ],
    tip: 'Queue fifteen to twenty minutes before the show in winter, and sit on the side facing the performers’ entrance for the best view.',
    faqs: [
      ['Who built Bagore ki Haveli?', 'Amar Chand Badwa, a prime minister of Mewar, in the 18th century.'],
      ['Is the Bagore ki Haveli dance show worth it?', 'Yes. It is an easy, lively introduction to Rajasthani folk dance and music, and suits all ages.'],
      ['How long is the show?', 'About an hour. Timings and tickets change, so confirm locally on the day.'],
    ],
    related: [['The ghats of Udaipur', p('ghats-of-udaipur')], ['Jagdish Temple', p('jagdish-temple')], itin, hub],
  },
  {
    slug: 'ghats-of-udaipur', kind: 'place', category: 'Lakes and ghats', geo: [24.5806, 73.6822],
    name: 'Gangaur and Ambrai Ghat',
    title: 'The ghats of Udaipur: Gangaur Ghat and Ambrai Ghat',
    seoTitle: 'Gangaur Ghat and Ambrai Ghat, Udaipur: Local Guide',
    description: 'Gangaur Ghat and Ambrai Ghat on Lake Pichola: what happens there, the best times for photographs and how to walk between them, from a Udaipur guide.',
    kicker: 'Steps down to the water', image: 'rajasthan.jpg',
    sub: 'Where Udaipur comes to bathe, pray, gossip and watch the sun go down.',
    answer: ['Which ghat in Udaipur is best?', 'Gangaur Ghat is the busiest and most atmospheric, with its triple-arched gateway and the Gangaur festival processions. Ambrai Ghat, across the water, has the finest view of the City Palace at sunset. Visit Gangaur in the morning and Ambrai in the evening.'],
    facts: [['Type', 'Lakeside steps (ghats)'], ['Where', 'Both on Lake Pichola, facing each other'], ['Time needed', '30 minutes each'], ['Best time', 'Gangaur at sunrise, Ambrai at sunset'], ['Good for', 'Photographers, slow travellers'], ['Nearby', 'Bagore ki Haveli, Chandpole bridge']],
    sections: [
      { h: 'Gangaur Ghat', p: [
        'Gangaur Ghat sits below Bagore ki Haveli, entered through a gateway of three arches. In the morning, local people bathe, wash and pray on the steps. In spring it is the focus of the Gangaur festival, when women carry images of the goddess Gauri down to the water.',
      ] },
      { h: 'Ambrai Ghat', p: [
        'Ambrai Ghat is on the western shore, in the Hanuman Ghat area. From its steps the whole City Palace lies across the lake, turning gold and then pink as the sun sets behind you. It is the most photographed view in the city.',
      ] },
      { h: 'Walking between them', p: [
        'Cross the lake by the footbridge near Chandpole. The walk from Gangaur Ghat to Ambrai Ghat takes about fifteen minutes through the lanes of the old city.',
      ] },
      { h: 'Ghat etiquette', list: [
        ['Ask first', 'Ask before photographing people bathing, and never photograph women washing without clear permission.'],
        ['Shoes', 'Take your shoes off where local people do, especially near shrines.'],
        ['Quiet', 'The ghats are used for prayer. Keep music and voices low.'],
      ] },
    ],
    tip: 'At Ambrai, stay for twenty minutes after sunset. When the palace lights come on, the blue hour is often better than the sunset itself.',
    faqs: [
      ['What is the best time to visit Gangaur Ghat?', 'Early morning for daily life on the steps, or the evening for the lake light. During the Gangaur festival in spring it is the centre of the celebrations.'],
      ['Where is the best sunset view of the City Palace?', 'Ambrai Ghat, on the opposite shore of Lake Pichola.'],
      ['Are the ghats safe at night?', 'They are generally busy and friendly in the evening. As anywhere, keep to lit lanes and watch the steps near the water.'],
    ],
    related: [['Lake Pichola', p('lake-pichola')], photo, ['Bagore ki Haveli', p('bagore-ki-haveli')], ['Festivals in Udaipur', p('festivals')]],
  },
  {
    slug: 'fateh-sagar-lake', kind: 'place', category: 'Lakes and ghats', geo: [24.6003, 73.6741],
    name: 'Fateh Sagar Lake',
    title: 'Fateh Sagar Lake, Udaipur: walks, islands and sunrise',
    seoTitle: 'Fateh Sagar Lake Udaipur: What to Do and When to Go',
    description: 'Fateh Sagar Lake guide: history, the promenade, Nehru Park, Moti Magri and the best time for a walk or boat ride, from a Udaipur tour leader.',
    kicker: 'The city’s favourite promenade', image: 'g-village.jpg',
    sub: 'Udaipur’s second great lake, where locals walk, snack and watch the hills.',
    answer: ['What is there to do at Fateh Sagar Lake?', 'Fateh Sagar is where Udaipur goes to relax. Walk the lakeside road at sunrise or sunset, take a boat to Nehru Park island, climb Moti Magri hill for the Maharana Pratap memorial, and snack at the street stalls. Allow one to two hours.'],
    facts: [['Type', 'Lake and lakeside promenade'], ['Where', 'North of the old city, about 10 minutes by road'], ['Time needed', '1 to 2 hours'], ['Best time', 'Sunrise for calm water, sunset for street life'], ['Good for', 'Families, walkers, a local evening'], ['Nearby', 'Saheliyon ki Bari, Moti Magri, Shilpgram']],
    sections: [
      { h: 'History', p: [
        'A lake was first made here in the late 17th century under Maharana Jai Singh. After it was damaged by floods, Maharana Fateh Singh rebuilt and enlarged it in the late 19th century, and it took his name. A canal links it to Lake Pichola.',
      ] },
      { h: 'Things to do', list: [
        ['The lakeside road', 'Walk or cycle along the eastern shore, with the Aravalli hills across the water.'],
        ['Nehru Park', 'A garden on an island in the lake, reached by boat.'],
        ['Moti Magri', 'A hill on the eastern shore with a memorial to Maharana Pratap and his horse Chetak, and views over both lakes.'],
        ['Street food', 'Corn, chai, and snacks from the stalls along the promenade in the evening.'],
      ] },
    ],
    tip: 'Come at sunrise, when the water is still and the hills are reflected in it, then go on to Saheliyon ki Bari before it gets busy.',
    faqs: [
      ['Who built Fateh Sagar Lake?', 'It was first built under Maharana Jai Singh in the 17th century and rebuilt and enlarged by Maharana Fateh Singh in the 19th century.'],
      ['Is Fateh Sagar better than Lake Pichola?', 'They are different. Pichola has the palaces and the old city; Fateh Sagar is open, green and where local families spend their evenings. See both.'],
      ['How far is Fateh Sagar from the old city?', 'About 10 minutes by road, depending on traffic.'],
    ],
    related: [['Saheliyon ki Bari', p('saheliyon-ki-bari')], ['Shilpgram', p('shilpgram')], places, itin],
  },
  {
    slug: 'sajjangarh-monsoon-palace', kind: 'place', category: 'Palaces and forts', geo: [24.5935, 73.6363],
    name: 'Sajjangarh (Monsoon Palace)',
    title: 'Sajjangarh Monsoon Palace, Udaipur: the sunset view',
    seoTitle: 'Sajjangarh Monsoon Palace Udaipur: Sunset Guide',
    description: 'Sajjangarh, Udaipur’s Monsoon Palace: its 1884 history, the hilltop sunset over the lakes, getting up the hill and when to go, from a local guide.',
    kicker: 'Palace on the hill', image: 'camel-sunset.jpg',
    sub: 'A hilltop palace built to watch the monsoon clouds roll in over Mewar.',
    answer: ['Is Sajjangarh Monsoon Palace worth it?', 'Yes, mainly for the view. Sajjangarh was built in 1884 by Maharana Sajjan Singh on a hill west of the city, and its terraces look over Udaipur’s lakes and the Aravalli hills. It is one of the best sunset points in Udaipur.'],
    facts: [['Type', 'Hilltop palace and viewpoint'], ['Where', 'West of the city, inside Sajjangarh Wildlife Sanctuary'], ['Time needed', '1.5 to 2 hours including the drive up'], ['Best time', 'Late afternoon to sunset'], ['Good for', 'Views, sunset, photographers'], ['Nearby', 'Sajjangarh Biological Park at the foot of the hill']],
    sections: [
      { h: 'History', p: [
        'Maharana Sajjan Singh began the palace in 1884 on Bansdara hill, high above the city. It was planned so the court could watch the monsoon clouds arrive over the hills, which is how it came to be called the Monsoon Palace. Sajjan Singh died young, and the palace was completed under his successor, Maharana Fateh Singh.',
      ] },
      { h: 'Visiting', p: [
        'The road climbs through Sajjangarh Wildlife Sanctuary, and private vehicles are usually stopped at the gate, with shared vehicles taking visitors up. The palace interior is modest; the reason to come is the panorama from the terraces. Check gate closing times, as you need to be back down soon after sunset.',
      ] },
    ],
    tip: 'Arrive about an hour before sunset. Watch the light go first on Fateh Sagar, then on Lake Pichola, then over the hills.',
    faqs: [
      ['Why is Sajjangarh called the Monsoon Palace?', 'It was built on a high hill so the court could watch the monsoon clouds approach.'],
      ['Who built Sajjangarh?', 'Maharana Sajjan Singh, from 1884.'],
      ['Can I drive my own car to the top?', 'Usually not. Most visitors take the shared vehicles from the gate. Rules can change, so check on the day.'],
    ],
    related: [photo, ['Fateh Sagar Lake', p('fateh-sagar-lake')], itin, places],
  },
  {
    slug: 'saheliyon-ki-bari', kind: 'place', category: 'Gardens, crafts and old city', geo: [24.6033, 73.6862],
    name: 'Saheliyon ki Bari',
    title: 'Saheliyon ki Bari, Udaipur: the garden of the maidens',
    seoTitle: 'Saheliyon ki Bari Udaipur: Garden of the Maidens',
    description: 'Saheliyon ki Bari, Udaipur’s 18th-century garden of fountains, lotus pools and marble elephants. History, what to see and when to go, from a local.',
    kicker: 'Fountains and shade', image: 'smiles.jpg',
    sub: 'An 18th-century royal garden of fountains and lotus pools near Fateh Sagar.',
    answer: ['What is Saheliyon ki Bari?', 'Saheliyon ki Bari, the garden of the maidens, is an 18th-century royal garden near Fateh Sagar Lake. Built for the women of the court, it has fountains fed by the lake, lotus pools, marble elephants and shaded lawns. It is a calm half-hour stop, best in the morning.'],
    facts: [['Type', 'Historic garden'], ['Where', 'Below Fateh Sagar Lake, north of the old city'], ['Time needed', '30 to 45 minutes'], ['Best time', 'Morning'], ['Good for', 'Families, a quiet break'], ['Nearby', 'Fateh Sagar Lake, Moti Magri']],
    sections: [
      { h: 'History', p: [
        'The garden is credited to Maharana Sangram Singh II in the 18th century, made as a retreat for the ladies of the court. Its fountains are fed by gravity from Fateh Sagar, with no pumps, which is why they still play.',
      ] },
      { h: 'What to see', list: [
        ['The fountains', 'Several fountain courts, including a central pool with marble pavilions.'],
        ['Lotus pool', 'A pool with stone elephants spouting water.'],
        ['Shade and lawns', 'A good place to rest between Fateh Sagar and the old city.'],
      ] },
    ],
    tip: 'Pair it with a sunrise walk on Fateh Sagar. You will have the garden almost to yourself before 10 am.',
    faqs: [
      ['What does Saheliyon ki Bari mean?', 'The garden of the maidens, or the garden of the companions.'],
      ['How long do I need at Saheliyon ki Bari?', 'Thirty to forty-five minutes.'],
      ['Who built Saheliyon ki Bari?', 'It is credited to Maharana Sangram Singh II in the 18th century.'],
    ],
    related: [['Fateh Sagar Lake', p('fateh-sagar-lake')], ['Shilpgram', p('shilpgram')], places, itin],
  },
  {
    slug: 'shilpgram', kind: 'place', category: 'Gardens, crafts and old city', geo: [24.6114, 73.6537],
    name: 'Shilpgram',
    title: 'Shilpgram, Udaipur: village crafts and the December festival',
    seoTitle: 'Shilpgram Udaipur: Crafts Village and Festival',
    description: 'Shilpgram near Udaipur: a rural arts and crafts village with traditional houses from western India, and a big crafts festival each December.',
    kicker: 'Crafts of western India', image: 'gujarat-fair.jpg',
    sub: 'A living museum of village houses, crafts and folk performers on the edge of the city.',
    answer: ['Is Shilpgram in Udaipur worth visiting?', 'Yes, especially in late December. Shilpgram is a rural arts and crafts village west of Fateh Sagar, with traditional houses from Rajasthan, Gujarat, Maharashtra and Goa. Its annual crafts festival brings artisans and folk performers from across India and is one of Udaipur’s liveliest events.'],
    facts: [['Type', 'Crafts village and open-air museum'], ['Where', 'West of Fateh Sagar Lake, about 20 minutes from the old city'], ['Time needed', '1.5 to 2 hours; longer during the festival'], ['Best time', 'Afternoon; late December for the festival'], ['Good for', 'Crafts, families, folk music'], ['Nearby', 'Fateh Sagar Lake']],
    sections: [
      { h: 'What it is', p: [
        'Shilpgram is run by the West Zone Cultural Centre. Across a hillside of open ground stand houses built in the traditional styles of western India, furnished with the objects people actually use. Craftspeople and performers work and play on site.',
      ] },
      { h: 'Shilpgram Utsav', p: [
        'Each year, usually over the last ten days of December, Shilpgram hosts a large crafts fair with artisans selling directly, food stalls and evening folk performances. It is crowded but a joy. Confirm the year’s dates locally before planning around it.',
      ] },
    ],
    tip: 'Buy directly from the makers, and ask them about their craft. Many artisans are happy to demonstrate if you show interest.',
    faqs: [
      ['When is the Shilpgram festival in Udaipur?', 'Usually in the last ten days of December. Check the current year’s dates before you travel.'],
      ['How far is Shilpgram from the old city?', 'About 20 minutes by road, west of Fateh Sagar Lake.'],
      ['Can I buy crafts at Shilpgram?', 'Yes, from the artisans on site, and especially at the December festival.'],
    ],
    related: [['Festivals in Udaipur', p('festivals')], ['Fateh Sagar Lake', p('fateh-sagar-lake')], ['Cultural tours in India', '/cultural-tours-india/'], places],
  },
  {
    slug: 'old-city-bazaars', kind: 'place', category: 'Gardens, crafts and old city', geo: [24.5818, 73.6869],
    name: 'Old city and bazaars',
    title: 'Udaipur old city and bazaars: a walker’s guide',
    seoTitle: 'Udaipur Old City and Bazaars: Where to Walk and Shop',
    description: 'How to explore Udaipur’s old city and bazaars: Ghanta Ghar, Bada Bazaar, Hathi Pol, the painting studios and what to buy, from a local guide.',
    kicker: 'Lanes, shops and workshops', image: 'moustache.jpg',
    sub: 'The lanes between the clock tower and the lake, where the city still lives and trades.',
    answer: ['Where should I shop in Udaipur?', 'Start at Ghanta Ghar, the clock tower, and walk through Bada Bazaar for spices, silver and textiles, then head to Hathi Pol for crafts and miniature paintings. The lanes around Jagdish Chowk are full of painting studios. Go in the late afternoon, when the bazaars are at their busiest.'],
    facts: [['Type', 'Historic old city and markets'], ['Where', 'Inside the old city walls, east of Lake Pichola'], ['Time needed', '2 hours or more'], ['Best time', 'Late afternoon and evening'], ['Good for', 'Shopping, street photography, food'], ['Nearby', 'City Palace, Jagdish Temple']],
    sections: [
      { h: 'The main bazaars', list: [
        ['Ghanta Ghar and Bada Bazaar', 'The old commercial heart: spice shops, sweets, brass, silver and saris.'],
        ['Hathi Pol', 'An old city gate whose market is known for crafts, textiles and miniature paintings.'],
        ['Jagdish Chowk and around', 'Studios selling miniature paintings, and small shops for leather, puppets and block prints.'],
        ['Mandi', 'The vegetable and grain market, best in the morning for colour and bustle.'],
      ] },
      { h: 'What to buy', list: [
        ['Miniature paintings', 'Udaipur has a living tradition of fine painting. Ask to see work in progress.'],
        ['Textiles', 'Block prints, bandhani tie-dye and leheriya from across Rajasthan.'],
        ['Silver and brass', 'Tribal-style silver jewellery and brass household pieces.'],
      ] },
      { h: 'How to shop well', p: [
        'Bargaining is normal in the bazaars but not in fixed-price shops. Take time, ask questions, and walk away politely if a price does not feel right. A guide is not there to take you shopping: if you would rather skip shops altogether, just say so.',
      ] },
    ],
    tip: 'Ask to see a miniature painter at work. Watching a squirrel-hair brush paint a single eyelash tells you more about value than any sales talk.',
    faqs: [
      ['What is Udaipur famous for buying?', 'Miniature paintings, textiles such as block prints and bandhani, silver jewellery and handicrafts.'],
      ['Is bargaining expected in Udaipur?', 'In the bazaars, yes, in a friendly way. Fixed-price shops and government emporiums do not bargain.'],
      ['Is the old city walkable?', 'Yes, and it is the best way to see it. The lanes are narrow and busy with scooters, so wear good shoes.'],
    ],
    related: [walk, food, ['City Palace', p('city-palace')], photo],
  },
  {
    slug: 'eklingji-and-nagda', kind: 'place', category: 'Day trips', geo: [24.7346, 73.7224],
    name: 'Eklingji and Nagda',
    title: 'Eklingji and Nagda: temples of the Mewar rulers',
    seoTitle: 'Eklingji Temple and Nagda Sas-Bahu Temples from Udaipur',
    description: 'Half-day trip from Udaipur to Eklingji, the Shiva temple of the Mewar rulers, and the carved Sas-Bahu temples at Nagda. History and local tips.',
    kicker: 'A half day north of the city', image: 'g-colonnade.jpg',
    sub: 'The family temple of the Mewar rulers and the finest carving near Udaipur.',
    answer: ['How do I visit Eklingji and Nagda from Udaipur?', 'Eklingji is about 22 km north of Udaipur, roughly 40 minutes by road, and Nagda is a few minutes beyond. Together they make an easy half-day trip: the living Shiva temple of the Mewar rulers, then the beautifully carved Sas-Bahu temples by a lake at Nagda.'],
    facts: [['Type', 'Temples, half-day trip'], ['Distance', 'About 22 km north of Udaipur, around 40 minutes'], ['Time needed', 'Half a day'], ['Best time', 'Morning or late afternoon'], ['Note', 'No photography inside Eklingji; dress modestly'], ['Combine with', 'Haldighati']],
    sections: [
      { h: 'Eklingji', p: [
        'In the village of Kailashpuri stands the temple of Eklingji, a form of Shiva who is regarded as the true ruler of Mewar. The Maharanas traditionally ruled as his diwan, or chief minister. The temple’s origins go back to the 8th century and Bappa Rawal, founder of the dynasty; the present complex was largely rebuilt in the 15th century. It is busy with worshippers, especially on Mondays.',
      ] },
      { h: 'Nagda and the Sas-Bahu temples', p: [
        'Nagda was an early Mewar capital. Little remains of the town, but two temples of the 10th and 11th centuries survive beside the lake, known as the Sas-Bahu, the mother-in-law and daughter-in-law temples. Their carved pillars, ceilings and figures are some of the finest stonework in the region, and you will often have them to yourself.',
      ] },
    ],
    tip: 'Visit Nagda first, early, for soft light on the carvings, then join the worshippers at Eklingji for the late-morning darshan.',
    faqs: [
      ['How far is Eklingji from Udaipur?', 'About 22 km, roughly 40 minutes by road.'],
      ['Can I take photographs at Eklingji temple?', 'No. Photography is not allowed inside the Eklingji complex, and phones and cameras may need to be deposited.'],
      ['What are the Sas-Bahu temples?', 'Two carved temples of the 10th and 11th centuries at Nagda, near Eklingji, with some of the finest early stone carving in Mewar.'],
    ],
    related: [trips, ['Haldighati', p('haldighati')], ['Heritage tours in India', '/heritage-tours-india/'], guide],
  },
  {
    slug: 'haldighati', kind: 'place', category: 'Day trips', geo: [24.8888, 73.6982],
    name: 'Haldighati',
    title: 'Haldighati: the battlefield of Maharana Pratap',
    seoTitle: 'Haldighati from Udaipur: Maharana Pratap’s Battlefield',
    description: 'Haldighati, site of the 1576 battle between Maharana Pratap and the Mughal army: what to see, the story of Chetak and how to visit from Udaipur.',
    kicker: 'Where Mewar made its stand', image: 'g-herders.jpg',
    sub: 'The narrow yellow-earth pass where Maharana Pratap fought the Mughal army in 1576.',
    answer: ['Why is Haldighati famous?', 'Haldighati is the mountain pass where Maharana Pratap of Mewar fought the Mughal army of Emperor Akbar, led by Raja Man Singh of Amber, in 1576. The battle and the story of Pratap’s horse Chetak are central to Rajasthan’s sense of itself. It is about 40 km from Udaipur.'],
    facts: [['Type', 'Historic battlefield and memorials'], ['Distance', 'About 40 km north of Udaipur, around 1 hour'], ['Time needed', '1.5 to 2 hours on site'], ['Best time', 'Morning'], ['Good for', 'History lovers, families'], ['Combine with', 'Eklingji and Nagda, or Kumbhalgarh']],
    sections: [
      { h: 'The battle', p: [
        'On 18 June 1576 the armies met in the narrow pass, named for its turmeric-yellow soil (haldi means turmeric). Pratap was not defeated in the sense of being captured: he withdrew to the hills and continued to resist for the rest of his life. His horse Chetak, wounded in the battle, is said to have carried him to safety before dying.',
      ] },
      { h: 'What to see', list: [
        ['The pass', 'The narrow track through yellow earth that gives Haldighati its name.'],
        ['Chetak Smarak', 'A memorial to Pratap’s horse.'],
        ['Rakt Talai', 'The open ground where much of the fighting took place.'],
        ['Museum', 'A privately run museum with dioramas and a short film on the battle.'],
      ] },
    ],
    tip: 'Read up on the battle before you go, or go with a guide. The landscape is quiet; the story is what brings it to life.',
    faqs: [
      ['When was the Battle of Haldighati?', 'On 18 June 1576.'],
      ['Who fought at Haldighati?', 'Maharana Pratap of Mewar against the Mughal army of Akbar, commanded by Raja Man Singh of Amber.'],
      ['How far is Haldighati from Udaipur?', 'About 40 km, roughly an hour by road.'],
    ],
    related: [['Eklingji and Nagda', p('eklingji-and-nagda')], ['Kumbhalgarh Fort', p('kumbhalgarh-fort')], trips, ['Heritage tours in India', '/heritage-tours-india/']],
  },
  {
    slug: 'kumbhalgarh-fort', kind: 'place', journeys: 'Kumbhalgarh|Ranakpur', category: 'Day trips', geo: [25.1486, 73.5868],
    name: 'Kumbhalgarh Fort',
    title: 'Kumbhalgarh Fort: the great wall of Mewar',
    seoTitle: 'Kumbhalgarh Fort from Udaipur: Guide and Day Trip',
    description: 'Kumbhalgarh Fort, a UNESCO-listed hill fort with walls that run for kilometres: history, what to see, drive time from Udaipur and pairing with Ranakpur.',
    kicker: 'UNESCO hill fort', image: 'g-herders.jpg',
    sub: 'A 15th-century hill fort with some of the longest walls in the world.',
    answer: ['Is Kumbhalgarh worth a day trip from Udaipur?', 'Yes. Kumbhalgarh is a 15th-century hill fort built by Rana Kumbha, part of the UNESCO-listed Hill Forts of Rajasthan, and the birthplace of Maharana Pratap. Its walls run for kilometres over the Aravalli hills. It is about 85 km from Udaipur and pairs well with Ranakpur.'],
    facts: [['Type', 'Hill fort, UNESCO World Heritage'], ['Distance', 'About 85 km north of Udaipur, around 2.5 hours'], ['Time needed', '2 to 3 hours at the fort'], ['Best time', 'October to March; morning or late afternoon'], ['Good for', 'History, views, walkers'], ['Combine with', 'Ranakpur Jain Temple']],
    sections: [
      { h: 'History', p: [
        'Rana Kumbha of Mewar built Kumbhalgarh in the 15th century as a refuge high in the Aravalli hills. It was so hard to take that it is said to have fallen only once. Maharana Pratap was born here in 1540. In 2013 Kumbhalgarh was inscribed by UNESCO as one of the Hill Forts of Rajasthan.',
      ] },
      { h: 'What to see', list: [
        ['The walls', 'Broad enough for horses to ride side by side, snaking over the hills. Walk a stretch for the views.'],
        ['Badal Mahal', 'The palace of the clouds at the summit, with wide views over the hills.'],
        ['Temples inside the walls', 'Dozens of Hindu and Jain temples, many quiet and little visited.'],
      ] },
      { h: 'Staying overnight', p: [
        'Kumbhalgarh is a long return day from Udaipur. Many travellers stay a night nearby to see the walls at sunset and sunrise, and to visit Ranakpur the next morning on the way to Jodhpur.',
      ] },
    ],
    tip: 'If you have the time, see Ranakpur in the morning and Kumbhalgarh in the afternoon, when the low light rakes along the walls.',
    faqs: [
      ['How far is Kumbhalgarh from Udaipur?', 'About 85 km, roughly 2.5 hours by road.'],
      ['Who built Kumbhalgarh Fort?', 'Rana Kumbha of Mewar, in the 15th century.'],
      ['Can I do Kumbhalgarh and Ranakpur in one day from Udaipur?', 'Yes, it is a full day of about 10 hours with a driver. Staying a night near either makes it more relaxed.'],
    ],
    related: [['Ranakpur Jain Temple', p('ranakpur-jain-temple')], trips, ['Rajasthan travel guide', '/destinations/rajasthan/'], ['Heritage tours in India', '/heritage-tours-india/']],
  },
  {
    slug: 'ranakpur-jain-temple', kind: 'place', journeys: 'Ranakpur', category: 'Day trips', geo: [25.1162, 73.4729],
    name: 'Ranakpur Jain Temple',
    title: 'Ranakpur Jain Temple: a forest of marble pillars',
    seoTitle: 'Ranakpur Jain Temple from Udaipur: Visiting Guide',
    description: 'Ranakpur Jain Temple: the 15th-century marble temple of Adinath, its carved pillars, dress rules, timing for visitors and the drive from Udaipur.',
    kicker: 'Marble in the Aravallis', image: 'g-colonnade.jpg',
    sub: 'A 15th-century Jain temple in a wooded valley, carved from pale marble.',
    answer: ['Why is Ranakpur temple famous?', 'Ranakpur is one of the most beautiful Jain temples in India. Built in the 15th century and dedicated to Adinath, the first Tirthankara, it is a hall of pale marble with well over a thousand carved pillars, traditionally said to be no two alike. It is about 90 km from Udaipur.'],
    facts: [['Type', 'Jain temple, in active worship'], ['Distance', 'About 90 km north-west of Udaipur, around 2.5 hours'], ['Time needed', '1 to 1.5 hours'], ['Visitors', 'Non-Jain visitors are usually admitted from around midday; check current hours'], ['Rules', 'Modest dress, no leather, no food inside'], ['Combine with', 'Kumbhalgarh Fort']],
    sections: [
      { h: 'History', p: [
        'The temple was begun in the 15th century by Dharna Shah, a Jain merchant and minister, under the patronage of Rana Kumbha, after whom Ranakpur is named. It is a chaumukha, or four-faced, temple, with images of Adinath facing the four directions.',
      ] },
      { h: 'What to look for', list: [
        ['The pillars', 'Each column is carved differently. Stand still in the hall and watch the light move between them.'],
        ['The ceilings', 'Domes carved with concentric rings of dancers and musicians.'],
        ['Parshvanath relief', 'A marble panel of the Tirthankara Parshvanath under the hoods of a many-headed serpent, carved in intricate knots.'],
        ['The Sun Temple', 'A smaller, older temple nearby, worth a quick stop.'],
      ] },
      { h: 'Visiting respectfully', p: [
        'This is a place of worship first. Cover shoulders and knees, leave leather belts, bags and shoes outside, and keep your voice down. An audio guide is often available at the entrance.',
      ] },
    ],
    tip: 'Arrive just as visitors are admitted, see the temple, then drive the beautiful hill road to Kumbhalgarh for the afternoon.',
    faqs: [
      ['How far is Ranakpur from Udaipur?', 'About 90 km, roughly 2.5 hours by road through the Aravalli hills.'],
      ['What is the dress code at Ranakpur?', 'Shoulders and knees covered. Leather items are not allowed inside.'],
      ['Is Ranakpur on the way from Udaipur to Jodhpur?', 'Yes, it is a popular stop on the road between Udaipur and Jodhpur.'],
    ],
    related: [['Kumbhalgarh Fort', p('kumbhalgarh-fort')], trips, ['Rajasthan travel guide', '/destinations/rajasthan/'], ['Photography tours in India', '/photography-tours-india/']],
  },
  {
    slug: 'chittorgarh-fort', kind: 'place', category: 'Day trips', geo: [24.8869, 74.6467],
    name: 'Chittorgarh Fort',
    title: 'Chittorgarh Fort: the old capital of Mewar',
    seoTitle: 'Chittorgarh Fort from Udaipur: History and Day Trip',
    description: 'Chittorgarh Fort, the vast UNESCO-listed former capital of Mewar: towers, palaces, its famous sieges and how to visit on a day trip from Udaipur.',
    kicker: 'Capital before Udaipur', image: 'rajasthan.jpg',
    sub: 'A vast hilltop fort of towers, temples and palace ruins, and the stories of its three sieges.',
    answer: ['Is Chittorgarh a good day trip from Udaipur?', 'Yes. Chittorgarh was the capital of Mewar before Udaipur and is one of the largest forts in India, part of the UNESCO-listed Hill Forts of Rajasthan. Its Victory Tower, palaces and temples sit on a long plateau. It is about 115 km from Udaipur, around two hours each way.'],
    facts: [['Type', 'Hill fort, UNESCO World Heritage'], ['Distance', 'About 115 km east of Udaipur, around 2 hours'], ['Time needed', '3 to 4 hours at the fort'], ['Best time', 'October to March'], ['Good for', 'History, heritage, photography'], ['Getting around', 'The plateau is large; use a vehicle between sites']],
    sections: [
      { h: 'History', p: [
        'For centuries Chittorgarh was the seat of the Mewar rulers. It was besieged three times, in 1303, 1535 and 1568, and each siege is remembered for the courage of its defenders. After the last, Maharana Udai Singh II moved his capital to the new city he had founded at Udaipur.',
      ] },
      { h: 'What to see', list: [
        ['Vijay Stambh', 'The Victory Tower, built by Rana Kumbha in the 15th century, carved inside and out.'],
        ['Kirti Stambh', 'The older Tower of Fame, a Jain monument.'],
        ['Rana Kumbha’s palace', 'The ruins of the great 15th-century palace.'],
        ['Padmini’s palace', 'A palace by a pool, tied to the story of Rani Padmini.'],
        ['Meera temple', 'Associated with the poet-saint Meerabai.'],
      ] },
    ],
    tip: 'Leave Udaipur early and do the fort in the morning; the plateau has little shade by midday.',
    faqs: [
      ['How far is Chittorgarh from Udaipur?', 'About 115 km, roughly 2 hours by road.'],
      ['How long should I spend at Chittorgarh Fort?', 'Three to four hours to see the main sites without rushing.'],
      ['Why did Mewar move its capital from Chittorgarh to Udaipur?', 'After the siege of 1568, the rulers based themselves at Udaipur, the city Maharana Udai Singh II had founded in the safer hills by Lake Pichola.'],
    ],
    related: [trips, ['City Palace', p('city-palace')], ['Heritage tours in India', '/heritage-tours-india/'], ['Rajasthan travel guide', '/destinations/rajasthan/']],
  },
  {
    slug: 'jaisamand-lake', kind: 'place', category: 'Day trips', geo: [24.25, 74.0],
    name: 'Jaisamand Lake',
    title: 'Jaisamand Lake: a great 17th-century lake near Udaipur',
    seoTitle: 'Jaisamand Lake from Udaipur: Day Trip Guide',
    description: 'Jaisamand Lake, built in the 1680s and one of the largest man-made lakes in India: what to see, how far it is from Udaipur and what to combine it with.',
    kicker: 'A quiet lake to the south-east', image: 'fishing.jpg',
    sub: 'A vast 17th-century lake with marble pavilions on its dam and wooded hills around.',
    answer: ['What is Jaisamand Lake?', 'Jaisamand is a vast lake about 50 km south-east of Udaipur, created by Maharana Jai Singh in the 1680s and long counted among the largest man-made lakes in Asia. Marble pavilions and elephants line its dam, and wooded islands dot the water. It makes a peaceful half-day trip.'],
    facts: [['Type', 'Historic lake and dam'], ['Distance', 'About 50 km south-east of Udaipur, 1 to 1.5 hours'], ['Time needed', 'Half a day'], ['Best time', 'After the monsoon, September to February'], ['Good for', 'A quiet escape, birdwatching'], ['Nearby', 'Jaisamand Wildlife Sanctuary']],
    sections: [
      { h: 'History', p: [
        'Maharana Jai Singh dammed the Gomati river here in the late 17th century, creating a lake much larger than Pichola or Fateh Sagar. The dam is lined with small marble chhatris and carved elephants, and summer palaces of the rulers look down from the hills on either side.',
      ] },
      { h: 'Visiting', p: [
        'Walk the dam, take a boat out on the water when boats are running, and look for waterbirds in the cool months. The lake is far quieter than Udaipur’s city lakes, which is much of its appeal.',
      ] },
    ],
    tip: 'Go in the late afternoon in winter, when the water turns silver and the birds come in to roost.',
    faqs: [
      ['How far is Jaisamand Lake from Udaipur?', 'About 50 km south-east, roughly 1 to 1.5 hours by road.'],
      ['Who built Jaisamand Lake?', 'Maharana Jai Singh of Mewar, in the 1680s.'],
      ['Is Jaisamand worth visiting?', 'Yes, if you want a quiet, scenic half day away from the city.'],
    ],
    related: [trips, ['Ambika Mata Temple, Jagat', p('ambika-mata-temple-jagat')], camp, places],
  },
  {
    slug: 'ambika-mata-temple-jagat', kind: 'place', category: 'Day trips', geo: [24.4436, 73.9175],
    name: 'Ambika Mata Temple, Jagat',
    title: 'Ambika Mata Temple, Jagat: carved stone in a quiet village',
    seoTitle: 'Ambika Mata Temple Jagat: 10th-Century Temple Guide',
    description: 'Ambika Mata Temple in Jagat village near Udaipur, a 10th-century temple of the goddess with superb carving. History, what to see, how to get there.',
    kicker: 'Where DV hosts his camp', image: 'g-village.jpg',
    sub: 'A 10th-century temple of the goddess, in the village where DV runs Sajjanbagh Camp.',
    answer: ['Why visit the Ambika Mata Temple at Jagat?', 'The Ambika Mata Temple at Jagat is a 10th-century temple of the goddess Durga as Ambika, with some of the finest early carving in Rajasthan, often compared to Khajuraho for its graceful figures. It lies in a quiet village about an hour from Udaipur, and few visitors find it.'],
    facts: [['Type', 'Hindu temple, in worship'], ['Distance', 'About an hour by road from Udaipur'], ['Time needed', '1 hour'], ['Best time', 'Morning light'], ['Good for', 'Art lovers, photographers, the curious'], ['Stay nearby', 'Sajjanbagh Camp, in the same village']],
    sections: [
      { h: 'The temple', p: [
        'The temple dates from the 10th century. It is dedicated to Ambika, a form of the goddess Durga, and its outer walls are covered with carved figures of goddesses, dancers and celestial women, many of them in remarkably fine condition. It is sometimes called the Khajuraho of Rajasthan for the grace of its sculpture.',
      ] },
      { h: 'Jagat village', p: [
        'Jagat is a working farming village in the hills, and the temple is still the centre of its life. DV hosts guests here at Sajjanbagh Camp, where a night under canvas ends with a sunrise walk and a visit to the temple.',
      ] },
    ],
    tip: 'Stay a night at the camp and see the temple at sunrise, when the stone glows and you will likely have it to yourself.',
    faqs: [
      ['How old is the Ambika Mata Temple at Jagat?', 'It dates from the 10th century.'],
      ['How far is Jagat from Udaipur?', 'About an hour by road, south-east of the city.'],
      ['Can I stay near the Jagat temple?', 'Yes. Sajjanbagh Camp, hosted by DV, is in Jagat village.'],
    ],
    related: [camp, ['Jaisamand Lake', p('jaisamand-lake')], trips, ['About DV', '/about/']],
  },
];

// ---------------------------------------------------------------- planning guides

const g = (x: Omit<Guide, 'kind'>): Guide => ({ kind: 'guide', ...x });

export const planGuides: Guide[] = [
  g({
    slug: 'places-to-visit',
    name: 'Places to visit in Udaipur',
    title: 'Places to visit in Udaipur: a local guide’s list',
    seoTitle: 'Places to Visit in Udaipur: 17 Sights by a Local Guide',
    description: 'The best places to visit in Udaipur and nearby, from the City Palace and Lake Pichola to Kumbhalgarh and Ranakpur, picked by a Udaipur tour leader.',
    kicker: 'Where to go', image: 'rajasthan.jpg',
    sub: 'Palaces, lakes, temples and day trips, chosen and explained by a guide who lives here.',
    answer: ['What are the must-see places in Udaipur?', 'If you only have a day or two: the City Palace, a sunset boat on Lake Pichola, Jagdish Temple, the ghats and old city bazaars, and the sunset from Sajjangarh. With more time, add Fateh Sagar and Shilpgram, then a day trip to Kumbhalgarh and Ranakpur or Eklingji and Nagda.'],
    facts: [['In the city', 'Palaces, lakes, ghats, temples, gardens and bazaars'], ['Day trips', 'Forts, temples and lakes within 2.5 hours'], ['Days needed', '2 to 4'], ['Best season', 'September to March'], ['Getting around', 'On foot in the old city; car with driver beyond'], ['Local help', 'Private guide on request']],
    sections: [],
    faqs: [
      ['What is the number one place to visit in Udaipur?', 'The City Palace, followed closely by a boat on Lake Pichola. Together they explain why the city exists.'],
      ['How many days are enough for Udaipur?', 'Two full days covers the city. Three or four lets you add a day trip and a slower evening on the lakes.'],
      ['What is near Udaipur for a day trip?', 'Kumbhalgarh Fort and Ranakpur Jain Temple to the north, Eklingji, Nagda and Haldighati closer by, and Chittorgarh to the east.'],
    ],
    related: [itin, trips, photo, walk],
  }),
  g({
    slug: 'itinerary',
    name: 'Udaipur itinerary',
    title: 'Udaipur itinerary: 1, 2, 3 and 4 days',
    seoTitle: 'Udaipur Itinerary: 1, 2, 3 and 4 Day Plans by a Local',
    description: 'Day-by-day Udaipur itineraries for 1, 2, 3 and 4 days, timed for the best light and the fewest crowds, written by a Udaipur tour leader.',
    kicker: 'Plan your days', image: 'dv-mural.jpg',
    sub: 'Day-by-day plans timed for light, heat and crowds.',
    answer: ['How many days do you need in Udaipur?', 'Two to three days is right for most travellers. One day covers the City Palace, Jagdish Temple and a sunset boat. Two adds Fateh Sagar, Sajjangarh and the old city at leisure. Three or four leaves room for Kumbhalgarh and Ranakpur, or a night in the countryside.'],
    facts: [['Ideal stay', '2 to 3 nights'], ['Pace', 'Mornings and evenings out, a rest at midday'], ['Getting around', 'Walk the old city; car with driver beyond'], ['Best season', 'September to March'], ['Add on', 'Heritage walk, food walk, camp night'], ['Planned by', 'DV, on request']],
    sections: [
      { h: 'One day in Udaipur', list: [
        ['Morning', 'City Palace at opening time, then Jagdish Temple and the painting studios around Jagdish Chowk.'],
        ['Midday', 'Lunch on a lakeside rooftop and a rest out of the sun.'],
        ['Afternoon', 'Bagore ki Haveli museum and Gangaur Ghat.'],
        ['Evening', 'Sunset boat on Lake Pichola, then the folk dance show at Bagore ki Haveli.'],
      ] },
      { h: 'Two days in Udaipur', p: ['Day one as above. On day two:'], list: [
        ['Sunrise', 'A walk along Fateh Sagar Lake while it is calm.'],
        ['Morning', 'Saheliyon ki Bari, then the old city heritage walk from Ghanta Ghar through the bazaars.'],
        ['Afternoon', 'Shilpgram, or a rest.'],
        ['Sunset', 'Sajjangarh Monsoon Palace, or Ambrai Ghat for the City Palace view.'],
      ] },
      { h: 'Three days in Udaipur', p: ['Add a day trip. The classic is Kumbhalgarh Fort and Ranakpur Jain Temple, about 10 hours return with a driver. For a shorter day, visit Eklingji, Nagda and Haldighati and be back for sunset. Start day two or three with the breakfast food walk.'] },
      { h: 'Four days or more', p: ['Spend a night at Sajjanbagh Camp in Jagat village, about an hour away: tents or open-air cots, a bonfire dinner, a sunrise farm walk and the 10th-century Ambika Mata temple. Or continue to Jodhpur via Ranakpur, or south to Dungarpur and into Gujarat.'] },
    ],
    tip: 'Do not try to see everything in the heat of the day. Udaipur rewards early starts, long lunches and late evenings by the water.',
    faqs: [
      ['Is one day enough for Udaipur?', 'One day covers the highlights in a rush. Two days lets you enjoy the city; three adds a day trip.'],
      ['Can I visit Kumbhalgarh and Ranakpur in one day?', 'Yes, as a full day of about 10 hours with a car and driver. An overnight stop makes it easier.'],
      ['What should I do in Udaipur in the evening?', 'A sunset boat on Lake Pichola, the folk show at Bagore ki Haveli, Ambrai Ghat at blue hour, and dinner on a rooftop.'],
    ],
    related: [places, trips, walk, camp],
  }),
  g({
    slug: 'day-trips',
    name: 'Day trips from Udaipur',
    title: 'Day trips from Udaipur: forts, temples and lakes',
    seoTitle: 'Day Trips from Udaipur: 7 Ideas from a Local Guide',
    description: 'The best day trips from Udaipur, with distances and drive times: Kumbhalgarh, Ranakpur, Chittorgarh, Eklingji and Nagda, Haldighati, Jaisamand, Jagat.',
    kicker: 'Beyond the city', image: 'g-herders.jpg',
    sub: 'Forts, temples, battlefields and lakes within two and a half hours of the city.',
    answer: ['What is the best day trip from Udaipur?', 'Kumbhalgarh Fort with Ranakpur Jain Temple is the classic: a UNESCO hill fort and a marble temple, about 10 hours return. For a shorter outing, Eklingji and Nagda take half a day. Chittorgarh suits history lovers, and Jagat suits those who want quiet villages and carving.'],
    facts: [['Closest', 'Eklingji and Nagda, about 40 minutes'], ['Classic', 'Kumbhalgarh and Ranakpur, full day'], ['History', 'Chittorgarh, Haldighati'], ['Quiet', 'Jaisamand Lake, Jagat village'], ['Transport', 'Car with driver is easiest'], ['Tip', 'Leave early; carry water']],
    sections: [
      { h: 'Distances at a glance', p: ['All times are approximate and depend on traffic and stops.'], list: [
        ['Eklingji and Nagda', 'About 22 km north, around 40 minutes. Half day.'],
        ['Haldighati', 'About 40 km north, around 1 hour. Pairs with Eklingji.'],
        ['Jaisamand Lake', 'About 50 km south-east, 1 to 1.5 hours. Half day.'],
        ['Jagat and Ambika Mata', 'About an hour south-east. Half day, or stay the night at the camp.'],
        ['Kumbhalgarh Fort', 'About 85 km north, around 2.5 hours. Full day, often with Ranakpur.'],
        ['Ranakpur Jain Temple', 'About 90 km north-west, around 2.5 hours. On the road to Jodhpur.'],
        ['Chittorgarh Fort', 'About 115 km east, around 2 hours. Full day.'],
      ] },
      { h: 'Combining trips', p: ['Kumbhalgarh and Ranakpur go together naturally. Eklingji, Nagda and Haldighati make an easy loop to the north. Jaisamand and Jagat combine on the south-east side, ideally with a night at Sajjanbagh Camp.'] },
    ],
    tip: 'If you are travelling on to Jodhpur, do not make Ranakpur a return trip: stop there on the way.',
    faqs: [
      ['How far is Kumbhalgarh from Udaipur?', 'About 85 km, roughly 2.5 hours by road.'],
      ['Is Chittorgarh worth a day trip from Udaipur?', 'Yes, for anyone interested in history. Allow about 2 hours each way and 3 to 4 hours at the fort.'],
      ['Do I need a guide for day trips from Udaipur?', 'Not necessarily, but forts and battlefields mean far more with someone who can tell their stories. DV guides day trips privately.'],
    ],
    related: [['Kumbhalgarh Fort', p('kumbhalgarh-fort')], ['Ranakpur Jain Temple', p('ranakpur-jain-temple')], ['Chittorgarh Fort', p('chittorgarh-fort')], guide],
  }),
  g({
    slug: 'food',
    name: 'Food in Udaipur',
    title: 'What to eat in Udaipur: Mewari and Rajasthani food',
    seoTitle: 'What to Eat in Udaipur: Local Food Guide',
    description: 'What to eat in Udaipur, from kachori and poha at breakfast to dal baati churma, gatte and laal maas. A local guide to Mewari and Rajasthani food.',
    kicker: 'Eat like a local', image: 'smiles.jpg',
    sub: 'Breakfast snacks, desert cooking and sweets, explained by someone who grew up on them.',
    answer: ['What food is Udaipur famous for?', 'Udaipur eats the food of Mewar and wider Rajasthan: hot kachori and mirchi vada at breakfast, dal baati churma, gatte ki sabzi, ker sangri, and for meat-eaters laal maas. Finish with malpua, or ghevar around the monsoon festival of Teej. Street breakfast in the old city is the best place to start.'],
    facts: [['Breakfast', 'Kachori, mirchi vada, poha, jalebi, chai'], ['Main dishes', 'Dal baati churma, gatte, ker sangri'], ['Non-vegetarian', 'Laal maas, safed maas'], ['Sweets', 'Malpua, ghevar, jalebi'], ['Vegetarian?', 'Very easy; much local food is vegetarian'], ['Try it', 'Udaipur food walk with DV']],
    sections: [
      { h: 'Breakfast in the old city', list: [
        ['Kachori', 'Fried pastry stuffed with spiced lentils or onion, eaten hot with chutney.'],
        ['Mirchi vada', 'A large green chilli stuffed with potato, battered and fried. Milder than it looks.'],
        ['Poha and jalebi', 'Flattened rice with peanuts and spices, often eaten with a twist of hot, syrupy jalebi.'],
        ['Masala chai', 'Sweet, milky, spiced tea, poured from height at every corner.'],
      ] },
      { h: 'Rajasthani dishes to try', list: [
        ['Dal baati churma', 'Baked wheat balls dipped in ghee, served with lentils and a sweet crumble. The dish of Rajasthan.'],
        ['Gatte ki sabzi', 'Gram-flour dumplings in a yoghurt curry.'],
        ['Ker sangri', 'Desert beans and berries cooked with spices, a reminder of how the desert cooks with what it has.'],
        ['Laal maas', 'A fiery red mutton curry, coloured with dried chillies.'],
        ['Makki dishes', 'Maize is a staple of the Mewar hills, eaten as flatbreads and savoury dishes in the villages.'],
      ] },
      { h: 'Eating well and safely', p: ['Eat where it is busy and the food is cooked hot in front of you. Drink bottled or filtered water. A thali at a local restaurant is the easiest way to try many dishes at once.'] },
    ],
    tip: 'Eat your first kachori standing at the stall, straight from the pan. Twenty minutes later it is a different, lesser thing.',
    faqs: [
      ['What is the famous food of Udaipur?', 'Dal baati churma, kachori, mirchi vada, gatte ki sabzi and, for meat-eaters, laal maas.'],
      ['Is Udaipur good for vegetarians?', 'Very. Much traditional Rajasthani food is vegetarian, and many restaurants serve only vegetarian food.'],
      ['Is street food safe in Udaipur?', 'Busy stalls frying or cooking food fresh are usually a safe choice. Go with a local the first time if you are unsure.'],
    ],
    related: [food, walk, itin, hub],
  }),
  g({
    slug: 'festivals',
    name: 'Festivals in Udaipur',
    title: 'Festivals in Udaipur: a month-by-month guide',
    seoTitle: 'Festivals in Udaipur: Month-by-Month Guide',
    description: 'Festivals in Udaipur through the year: Holi, Gangaur and the Mewar Festival, Rath Yatra, Hariyali Amavasya, Teej, Gavri, Diwali and Shilpgram.',
    kicker: 'The city in celebration', image: 'gavri.jpg',
    sub: 'When Udaipur dresses up, and how to be there.',
    answer: ['What is the biggest festival in Udaipur?', 'Gangaur, in March or April, is the festival most tied to Udaipur, celebrated alongside the Mewar Festival with processions to Gangaur Ghat and boats on Lake Pichola. Holi, Diwali and the December crafts fair at Shilpgram are also wonderful times to visit. Most dates follow the Hindu lunar calendar.'],
    facts: [['Spring', 'Holi, Gangaur and Mewar Festival'], ['Monsoon', 'Rath Yatra, Hariyali Amavasya, Teej'], ['After the rains', 'Gavri, Navratri, Dussehra'], ['Autumn', 'Diwali'], ['Winter', 'Shilpgram Utsav'], ['Dates', 'Lunar calendar; confirm each year']],
    sections: [
      { h: 'Through the year', list: [
        ['Holi (February or March)', 'The festival of colours. In Udaipur the eve, Holika Dahan, is marked with a bonfire ceremony at the City Palace.'],
        ['Gangaur and the Mewar Festival (March or April)', 'Women worship Gauri for marital happiness and carry her images in procession to Gangaur Ghat. Udaipur adds music, dance and boats on the lake.'],
        ['Rath Yatra (June or July)', 'The deity of Jagdish Temple is drawn through the old city on a great chariot.'],
        ['Hariyali Amavasya (July or August)', 'A monsoon fair around Fateh Sagar and Saheliyon ki Bari, celebrating the green season.'],
        ['Teej (July or August)', 'A monsoon festival for women, with swings, green clothes and ghevar sweets.'],
        ['Gavri (August and September)', 'A ritual dance-drama of the Bhil community, performed in villages around Udaipur for weeks after Raksha Bandhan. A rare and special thing to see.'],
        ['Navratri and Dussehra (September or October)', 'Nine nights of the goddess, with garba dancing, ending with Dussehra.'],
        ['Diwali (October or November)', 'The festival of lights. The old city and lakes glow with lamps.'],
        ['Shilpgram Utsav (late December)', 'A crafts fair with artisans and performers from across India.'],
      ] },
      { h: 'Planning around a festival', p: ['Festivals fill hotels quickly and lunar dates shift each year, so plan early and confirm dates before booking. DV can tell you the dates for your year and how to see each festival respectfully.'] },
    ],
    tip: 'For Gavri, go with someone the community knows. It is a living ritual, not a show, and the welcome you receive depends on how you arrive.',
    faqs: [
      ['When is Gangaur in Udaipur?', 'In March or April, on dates set by the Hindu lunar calendar. Check the dates for your year before you travel.'],
      ['What is Gavri?', 'A ritual dance-drama of the Bhil community, performed in villages around Udaipur over several weeks after Raksha Bandhan, usually in August and September.'],
      ['Is Diwali a good time to visit Udaipur?', 'Yes. The city is lit with lamps and the weather is pleasant, but hotels fill early.'],
    ],
    related: [['Festival tours in India', '/festival-tours-india/'], ['Gangaur and Ambrai Ghat', p('ghats-of-udaipur')], ['Shilpgram', p('shilpgram')], ['Best time to visit Udaipur', p('best-time-to-visit')]],
  }),
  g({
    slug: 'photo-spots',
    name: 'Photo spots in Udaipur',
    title: 'Best photo spots in Udaipur, with the right time of day',
    seoTitle: 'Best Photo Spots in Udaipur: When and Where to Shoot',
    description: 'The best photography spots in Udaipur and when to shoot them: ghats at sunrise, the City Palace from Ambrai, Sajjangarh sunset, old city street life.',
    kicker: 'For photographers', image: 'moustache.jpg',
    sub: 'From a photography tour leader who has shot this city since 2004.',
    answer: ['Where are the best photo spots in Udaipur?', 'Ambrai Ghat for the City Palace at sunset and blue hour; Gangaur Ghat at sunrise for daily life; Sajjangarh for a panorama of the lakes; Jagdish Temple and the old city lanes for street photography; and Fateh Sagar at dawn for reflections. Time matters more than place in Udaipur.'],
    facts: [['Sunrise', 'Gangaur Ghat, Fateh Sagar'], ['Sunset', 'Ambrai Ghat, Sajjangarh, a Pichola boat'], ['Street', 'Old city lanes, Jagdish Chowk, bazaars'], ['Portraits', 'Villages outside the city'], ['Season', 'October to March for clear light; monsoon for drama'], ['Guide', 'DV leads photography tours']],
    sections: [
      { h: 'Spot by spot', list: [
        ['Ambrai Ghat', 'The classic City Palace view across Lake Pichola. Sunset, then stay for blue hour when the palace lights come on.'],
        ['Gangaur Ghat', 'Bathers, worshippers and the triple-arched gateway at sunrise.'],
        ['Lake Pichola by boat', 'Low angles on the Lake Palace, Jag Mandir and the ghats.'],
        ['Sajjangarh', 'A long-lens panorama of the lakes and hills at sunset.'],
        ['Jagdish Temple steps', 'Worshippers, flower sellers and carved stone in morning light.'],
        ['Old city lanes', 'Doorways, painted walls, workshops and the play of light in narrow streets.'],
        ['Fateh Sagar at dawn', 'Mist and reflections of the Aravalli hills.'],
        ['Village portraits', 'The hill villages around Udaipur, with time and introductions, for honest portraits.'],
      ] },
      { h: 'Photographing people with respect', p: ['Ask first, with a smile and a gesture if you share no language. Show people the picture. Do not photograph inside temple sanctums, or people bathing without clear consent. If someone asks for money in return for a photograph, decide whether that is a picture you want.'] },
    ],
    tip: 'Shoot Ambrai Ghat with the sun behind you at sunset, then turn round: the light on the faces of the people watching the palace is often the better picture.',
    faqs: [
      ['What is the best time for photography in Udaipur?', 'The hour after sunrise and the hour around sunset, from October to March. The monsoon months bring dramatic skies and green hills.'],
      ['Where is the best view of the City Palace?', 'Ambrai Ghat, across Lake Pichola, or from a boat on the lake.'],
      ['Can I use a drone in Udaipur?', 'Drones need permission in India and are restricted around palaces, airports and many heritage sites. Do not fly without the required clearances.'],
    ],
    related: [['Photography tours in India', '/photography-tours-india/'], ['Gangaur and Ambrai Ghat', p('ghats-of-udaipur')], ['Sajjangarh Monsoon Palace', p('sajjangarh-monsoon-palace')], walk],
  }),
  g({
    slug: 'how-to-reach',
    name: 'How to reach Udaipur',
    title: 'How to reach Udaipur by air, rail and road',
    seoTitle: 'How to Reach Udaipur by Air, Train and Road',
    description: 'How to get to Udaipur: Maharana Pratap Airport, Udaipur City railway station, road distances from Jaipur, Jodhpur and Ahmedabad, and getting around.',
    kicker: 'Getting here', image: 'camel-sunset.jpg',
    sub: 'Flights, trains, road distances, and how to get around once you arrive.',
    answer: ['How do I get to Udaipur?', 'Most international travellers fly into Delhi or Mumbai and take a short domestic flight to Udaipur’s Maharana Pratap Airport, about 22 km from the city. Trains connect Udaipur City station with Delhi, Jaipur and other cities, and good roads link Udaipur with Jaipur, Jodhpur and Ahmedabad.'],
    facts: [['Airport', 'Maharana Pratap Airport (UDR), Dabok, about 22 km east'], ['Railway', 'Udaipur City station'], ['From Jaipur', 'About 400 km by road, 6 to 7 hours'], ['From Jodhpur', 'About 250 km, around 5 hours, via Ranakpur'], ['From Ahmedabad', 'About 260 km, 4 to 5 hours'], ['In town', 'Walk, auto-rickshaw, taxi']],
    sections: [
      { h: 'By air', p: ['Udaipur’s Maharana Pratap Airport is at Dabok, about 22 km east of the city, roughly 30 to 45 minutes by taxi. It has domestic flights from major Indian cities, including Delhi and Mumbai, which are the usual international gateways.'] },
      { h: 'By train', p: ['Udaipur City railway station is a short drive from the old city. Trains connect Udaipur with Delhi, Jaipur, Ahmedabad and other cities. Book ahead in the cool season, when trains fill up.'] },
      { h: 'By road', p: ['Udaipur sits on good highways. The drive from Jodhpur is one of the most beautiful in Rajasthan, through the Aravalli hills with a stop at Ranakpur. From Jaipur the drive can be broken at Chittorgarh or Pushkar.'] },
      { h: 'Getting around Udaipur', list: [
        ['On foot', 'The best way to see the old city, whose lanes are narrow and close together.'],
        ['Auto-rickshaws', 'Agree the fare before you set off, or use a ride-hailing app where available.'],
        ['Taxis and drivers', 'A car with driver is easiest for Sajjangarh, Shilpgram and day trips.'],
      ] },
    ],
    tip: 'Fly in, but drive out to Jodhpur through Ranakpur and Kumbhalgarh. The road is half the experience.',
    faqs: [
      ['Which airport is nearest to Udaipur?', 'Maharana Pratap Airport at Dabok, about 22 km east of the city.'],
      ['How far is Udaipur from Jaipur?', 'About 400 km by road, roughly 6 to 7 hours.'],
      ['How far is Udaipur from Jodhpur?', 'About 250 km, around 5 hours, or longer with a stop at Ranakpur.'],
    ],
    related: [itin, ['Best time to visit Udaipur', p('best-time-to-visit')], ['Udaipur travel tips', p('travel-tips')], hub],
  }),
  g({
    slug: 'best-time-to-visit',
    name: 'Best time to visit Udaipur',
    title: 'Best time to visit Udaipur, month by month',
    seoTitle: 'Best Time to Visit Udaipur: Month-by-Month Guide',
    description: 'The best time to visit Udaipur, month by month: cool winters, hot summers and the green monsoon, with festivals and lake levels, from a local guide.',
    kicker: 'When to come', image: 'g-village.jpg',
    sub: 'Weather, lake levels and festivals through the year.',
    answer: ['When is the best time to visit Udaipur?', 'September to March. After the monsoon the lakes are usually full and the hills green, and from October to February the days are warm and the nights cool. April to June is very hot. July and August bring rain, green hills and dramatic skies, and fewer visitors.'],
    facts: [['Best', 'October to February'], ['Green and lakes full', 'August to October, after a good monsoon'], ['Hot', 'April to June'], ['Monsoon', 'July to September'], ['Busiest', 'Late December, festivals, long weekends'], ['Quietest', 'May, June and the monsoon']],
    sections: [
      { h: 'Season by season', list: [
        ['October to February', 'The classic season. Warm days, cool evenings, clear light. Book ahead for Christmas, New Year and Diwali.'],
        ['March', 'Warming up but pleasant. Holi and Gangaur often fall now.'],
        ['April to June', 'Very hot in the middle of the day. Travel early and late, and rest at midday. Lake levels may be low.'],
        ['July to September', 'The monsoon. Rain comes in bursts, the Aravallis turn green, and the lakes fill. Beautiful, quiet and good for photography.'],
      ] },
      { h: 'Lake levels', p: ['Udaipur’s lakes depend on the monsoon. After a good rain they are full from late August and stay that way through the winter. After a weak monsoon, Pichola can be low by spring. If the boats and reflections matter to you, come between September and February.'] },
    ],
    tip: 'Late September and early October is an underrated window: the hills are often still green, the lakes full, and the winter crowds not yet arrived.',
    faqs: [
      ['Which month is best for Udaipur?', 'October to February for weather. September and October for green hills and full lakes.'],
      ['Is Udaipur good in the monsoon?', 'Yes. The hills turn green, the lakes fill, and there are fewer visitors. Expect some rain each day.'],
      ['Is Udaipur too hot in summer?', 'From April to June the middle of the day is very hot. Mornings and evenings are still enjoyable.'],
    ],
    related: [['Festivals in Udaipur', p('festivals')], itin, ['Best time to visit Rajasthan', '/journal/best-time-to-visit-rajasthan/'], hub],
  }),
  g({
    slug: 'travel-tips',
    name: 'Udaipur travel tips',
    title: 'Udaipur travel tips: etiquette, safety and money',
    seoTitle: 'Udaipur Travel Tips: Etiquette, Safety and Money',
    description: 'Practical Udaipur travel tips from a local guide: what to wear, temple etiquette, safety, money, getting around, and common first-timer mistakes.',
    kicker: 'Good to know', image: 'dv-mural.jpg',
    sub: 'The practical things a local friend would tell you before you arrive.',
    answer: ['Is Udaipur safe for tourists?', 'Yes. Udaipur is one of the friendliest and most relaxed cities in India for visitors, including women travelling alone. Use normal care: agree fares in advance, keep valuables close in crowds, dress modestly at temples, and drink bottled or filtered water. A local contact makes everything easier.'],
    facts: [['Dress', 'Modest; cover shoulders and knees at temples'], ['Shoes', 'Off at temples and some ghats'], ['Money', 'Carry some cash in small notes'], ['Water', 'Bottled or filtered only'], ['Transport', 'Agree auto-rickshaw fares first'], ['Language', 'Hindi and Mewari; English widely understood']],
    sections: [
      { h: 'Etiquette', list: [
        ['Temples', 'Remove shoes, cover shoulders and knees, and do not photograph in sanctums. No leather in Jain temples.'],
        ['People', 'Ask before taking photographs. Use your right hand to give and receive.'],
        ['Greetings', 'A smile and "namaste" go a long way. In Mewar you will also hear "khamma ghani".'],
      ] },
      { h: 'Money', p: ['Cards are accepted in hotels and larger shops, but small stalls, auto-rickshaws and temples often need cash. Carry small notes. ATMs are easy to find in the city.'] },
      { h: 'Common first-timer mistakes', list: [
        ['Rushing', 'Trying to see everything in one day, in the midday heat.'],
        ['Missing sunrise', 'The ghats and Fateh Sagar are at their best early.'],
        ['Skipping the countryside', 'Udaipur’s villages and hills are as rewarding as its palaces.'],
        ['Unplanned festivals', 'Arriving at festival time without a booked room.'],
      ] },
    ],
    tip: 'Have one trusted local number saved on WhatsApp before you arrive. It solves more problems than any app.',
    faqs: [
      ['Is Udaipur safe for solo women travellers?', 'Udaipur is generally considered one of the more relaxed cities in India for women travelling alone. Use the same care you would anywhere, and dress modestly.'],
      ['What should I wear in Udaipur?', 'Light, loose clothes that cover shoulders and knees, especially for temples. A scarf is useful. Warm layers for winter evenings.'],
      ['Do I need cash in Udaipur?', 'Yes, some. Many small shops, stalls and rickshaws prefer cash.'],
    ],
    related: [['How to reach Udaipur', p('how-to-reach')], ['India travel questions', '/faq/'], guide, hub],
  }),
];

export const allGuides = [...planGuides, ...placeGuides];
export const placeCategories: PlaceCategory[] = ['Palaces and forts', 'Lakes and ghats', 'Temples', 'Gardens, crafts and old city', 'Day trips'];
export const guideWa = (g: Guide, where = 'Udaipur') => `Hello DV, I am reading your ${g.name} guide and would like help planning ${where}. Dates: , people: `;
export const udaipurSet: GuideSet = { key: 'udaipur', name: 'Udaipur', base: guideBase, type: 'City', plan: planGuides, places: placeGuides, categories: placeCategories };
export const guideContact = `Email ${site.email} or WhatsApp ${site.phone}`;
