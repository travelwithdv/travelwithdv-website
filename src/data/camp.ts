// Sajjanbagh Camp, Jagat. Facts from the camp's own page on Shades of Udaipur (DV is host and a partner), rewritten for this site.
import { site } from './site';

export const CAMP_IMG = 'https://shadesofudaipur.com/assets/img/camping-udaipur-sajjanbagh-';
export const campImg = (n: string) => `${CAMP_IMG}${n}.webp`;
export const camp = {
  path: '/sajjanbagh-camp-udaipur/',
  name: 'Sajjanbagh Camp',
  title: 'Sajjanbagh Camp, Jagat: a countryside camp near Udaipur',
  seoTitle: 'Sajjanbagh Camp, Jagat: Camping near Udaipur with DV',
  description: 'Camping near Udaipur at Sajjanbagh Camp in Jagat village, an hour from the city: tents or open-air cots, a bonfire dinner, a sunrise farm walk, hosted by DV.',
  location: 'Jagat village, Udaipur district, Rajasthan',
  maps: 'https://www.google.com/maps/search/?api=1&query=Sajjanbagh%20Camp%2C%20Jagat%2C%20Udaipur%2C%20Rajasthan',
  source: 'https://shadesofudaipur.com/camping-in-udaipur.html',
  intro: [
    'Some of the best evenings DV spends with travellers are not in a palace or a safari lodge but in a field an hour outside Udaipur. Sajjanbagh Camp sits in Jagat, a farming village in the low Aravalli hills, where the sky goes properly dark at night and the only sounds in the morning are birds and the odd tractor.',
    'It is a simple, friendly place: a row of tents, traditional cots laid out under the stars, a fire circle, a pool, and a rock-top lounge for sunrise. DV started it out of his own love of trekking and camping, and he hosts it himself.',
  ],
  facts: [
    ['Where', 'Jagat village, Udaipur district, Rajasthan'],
    ['From Udaipur', 'About an hour by road'],
    ['Sleep', 'Dome tents with fresh bedding, or open-air cots with quilts'],
    ['On site', 'Fire circle, farm fields, pool, rock-top lounge'],
    ['Nearby', 'Ambika Mata temple, 10th century, a short drive'],
    ['Best season', 'October to March'],
    ['Host', 'Digvijay Singh Jagat (DV)'],
    ['Book', `WhatsApp or call ${site.phone}`],
  ] as [string, string][],
  why: [
    ['Close enough for an evening escape', 'Leave Udaipur around 4 pm and you are at the fire before the sun goes down.'],
    ['Real countryside', 'Fields, open sky and the Aravalli ridges, far from city lights.'],
    ['Your choice of bed', 'A tent with proper bedding, or a cot under the stars if you would rather wake with the sky.'],
    ['A host who knows travellers', 'DV has led cultural and photography tours since 2004, and runs the camp with the same attention to light, timing and company.'],
    ['A great temple next morning', 'The carved 10th-century Ambika Mata temple in Jagat is minutes away.'],
  ] as [string, string][],
  sleep: [
    ['Tents', 'A neat row of dome tents, each made up with fresh bedding, a short walk from the fire circle.', 'tent-inside'],
    ['Open-air cots', 'Traditional cots with quilts, set out facing the sunset, for anyone who wants to sleep under the stars.', 'open-air-cots'],
    ['Rock-top lounge', 'A cushioned lounge up on the rocks, the best seat in camp for first light.', 'rock-lounge'],
  ] as [string, string, string][],
  day: [
    ['Evening', 'Tea and snacks on arrival, games as the light softens, then a bonfire with music and dinner as the hills go dark.', 'bonfire-evening'],
    ['Sunrise', 'Morning tea, then an unhurried walk through the fields around the camp while the light is low and golden.', 'farm-walk'],
    ['Breakfast', 'Breakfast outdoors with a view over the tents, and time by the pool before you leave.', 'breakfast'],
  ] as [string, string, string][],
  trip: [
    ['4:00 pm', 'Leave Udaipur'],
    ['5:00 pm', 'Arrive at camp, high tea at 5:15'],
    ['Evening', 'Games, bonfire with music, dinner, night under the stars'],
    ['7:00 am', 'Morning tea and a short farm walk'],
    ['8:30 am', 'Breakfast'],
    ['10:00 am', 'Visit the Ambika Mata temple, then drive back to Udaipur'],
  ] as [string, string][],
  gallery: [
    ['tents', 'Tents at golden hour'],
    ['hills', 'The fire circle and the Aravalli hills'],
    ['sunrise', 'Sunrise from the rock-top lounge'],
    ['pool', 'The pool at dusk'],
    ['fire-circle', 'Guests gathering at the fire circle'],
  ] as [string, string][],
  faqs: [
    ['Where can I go camping near Udaipur?', 'Sajjanbagh Camp is in Jagat village, about an hour by road from Udaipur. You can sleep in a tent or on an open-air cot, with a bonfire dinner in the evening and a farm walk at sunrise.'],
    ['How far is Sajjanbagh Camp from Udaipur?', 'About one hour by road. On the group overnight trips you leave Udaipur at 4 pm and reaches camp around 5 pm.'],
    ['Who runs the camp?', 'DV (Digvijay Singh Jagat), the founder of Travel with DV. He is a licensed tour leader from Udaipur who has led cultural and photography tours since 2004.'],
    ['How much does it cost?', `Overnight group trips from Udaipur run on set dates and include transport, high tea, dinner, breakfast and the temple visit. Message ${site.phone} on WhatsApp for the next date and price.`],
    ['Can I add a night at the camp to a Rajasthan tour?', 'Yes. A night at Sajjanbagh fits easily into any journey that passes through Udaipur, and is a lovely contrast to city hotels. Mention it when you enquire.'],
    ['What is near the camp?', 'The Ambika Mata temple in Jagat, built in the 10th century and known for its fine carved sculpture, is a short drive away. The overnight trip visits it on the second morning.'],
    ['When is the best time to camp near Udaipur?', 'October to March. Days are pleasant and nights cool and clear, which is perfect for a bonfire and sleeping outdoors.'],
    ['How do I book?', `Call or WhatsApp ${site.phone} with your date and the number of people.`],
  ] as [string, string][],
};
