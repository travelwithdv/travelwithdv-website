// Planning questions from travellers around the world. Keep answers factual and current.
export const faqGroups: { title: string; items: [string, string][] }[] = [
  { title: 'Planning your journey', items: [
    ['How does planning a private journey with DV work?', 'Send a message with your rough dates, interests and the number of travellers. DV replies personally with ideas and a draft route, then refines it with you until it is right, and sends a quote for that exact plan.'],
    ['How far in advance should I book?', 'Three to six months ahead is comfortable for most journeys. For festivals, the Christmas and New Year weeks, or tiger safaris in popular zones, six to twelve months is better.'],
    ['Can the itinerary be customised?', 'Yes. Every journey is private, so routes, pace, hotels and length can all be changed around your interests and budget.'],
    ['How much does a journey cost?', 'Every journey is priced for your dates, group size and choice of hotels, so DV sends a personal quote with your draft route rather than a fixed brochure price.'],
    ['How big are the groups?', 'Journeys are private: just you, or you and the people you choose to travel with. That keeps you flexible and able to stay longer where you like.'],
    ['Do you plan journeys for families and older travellers?', 'Yes. The pace, the length of drives and the choice of hotels can all be adjusted for children or for travellers who prefer a gentler rhythm.'],
  ]},
  { title: 'Travelling to India from abroad', items: [
    ['I am travelling from the USA. Is that common for DV?', 'Very. Most of the more than 1,800 travellers DV has looked after since 2004 came from the USA, so he is used to planning around long-haul flights, jet lag and US holiday dates. Everything is arranged in English, on email or WhatsApp, and US citizens can usually apply for an Indian e-Visa online before travelling.'],
    ['Do I need a visa for India?', 'Most visitors need a visa. Citizens of many countries can apply for an e-Visa online through the official Government of India website (indianvisaonline.gov.in) before travelling. Check the current rules for your passport well ahead of your trip.'],
    ['Which city should I fly into?', 'It depends on the route. Delhi suits Rajasthan, Varanasi and the Himalaya; Mumbai suits Gujarat and Karnataka; Kochi, Chennai or Bengaluru suit the south; Kolkata suits the east and North East. DV will suggest the best arrival and departure points.'],
    ['Is India safe for foreign travellers?', 'With sensible precautions and a well-planned route, India is a rewarding and safe destination for most travellers. On a private journey you have a driver, local guides and DV on WhatsApp throughout, which removes most of the stress of independent travel.'],
    ['Is India suitable for solo women travellers?', 'Yes, and many women travel with DV. Private transport, trusted hotels and local guides make a real difference. Dressing modestly, especially at religious sites and in villages, is respectful and helps you blend in.'],
    ['What vaccinations or health precautions do I need?', 'Speak to a travel clinic or your doctor six to eight weeks before you travel, as advice depends on your health and route. Drink bottled or filtered water and take comprehensive travel insurance.'],
  ]},
  { title: 'On the road', items: [
    ['What is the best time to visit India?', 'October to March suits most regions, including Rajasthan, Varanasi, Gujarat and the south. Ladakh and Spiti are best from June to September, when the high passes are open.'],
    ['What should I pack?', 'Light, modest layers that cover shoulders and knees, a warm layer for winter mornings and desert nights, comfortable walking shoes that slip off easily at temples, a scarf, sun protection and any personal medicines.'],
    ['Will I have mobile data?', 'Yes, in most places. An Indian SIM or eSIM is easy to arrange, and coverage is good except in remote mountain and border areas.'],
    ['Can dietary needs be catered for?', 'Easily. India has a long vegetarian tradition, and hotels and restaurants are used to vegan, gluten-free and allergy requests. Tell DV in advance.'],
    ['Do I need a professional camera on a photography tour?', 'No. Phone and mirrorless photographers are welcome, and guidance suits every level.'],
    ['Can I photograph people and temples?', 'Usually yes, after asking. Some temples and inner shrines, cremation ghats and certain rituals forbid photography. Your guide will always tell you.'],
  ]},
];
export const allFaqs = faqGroups.flatMap((g) => g.items);
