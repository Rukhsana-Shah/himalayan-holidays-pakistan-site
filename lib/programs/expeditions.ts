// Mountaineering expedition pages, at /programs/<slug>.
// Original copy. Days and altitudes are typical for each route; final plans are agreed with each team.

import type { ProgramDetail } from '../data';

const eyebrow = 'Mountaineering Expedition';

/** The two ways we support a climb, shown as cards on every expedition page */
export const SERVICE_LEVELS: NonNullable<ProgramDetail['formats']> = [
  {
    name: 'Base camp service',
    length: 'For self-sufficient teams',
    text: [
      'We handle everything up to base camp and back: permits and the liaison officer, the briefing at the Ministry of Tourism, flights, hotels, transport, porters, the base camp cook and kitchen, tents and fuel.',
      'Your team climbs independently above base camp.',
    ],
  },
  {
    name: 'Full support',
    length: 'For climbers who want a team on the mountain',
    text: [
      'Everything in base camp service, plus experienced high-altitude porters, fixed ropes, stocked high camps and oxygen on the 8,000 m peaks.',
      'We match the team to the route and to your experience.',
    ],
  },
];

const CLOSING: ProgramDetail['closing'] = {
  title: 'Safety on the mountain',
  text: [
    'Every expedition carries a satellite phone and a full medical kit. Helicopter rescue is arranged in advance, with the bond lodged before you leave Islamabad. Weather forecasts are relayed to base camp throughout the climb.',
    'We have supported expeditions in the Karakoram and Himalaya since the 1980s, from the German Trango Tower expedition to Reinhold Messner on Nanga Parbat in 2000.',
  ],
};

export const EXPEDITION_SERVICES = [
  'Expedition permit & liaison officer',
  'Ministry of Tourism briefing & paperwork',
  'Domestic flights or road transport',
  'Hotels in Islamabad & on the route',
  'Porters to and from base camp',
  'Base camp cook, kitchen, mess & sleeping tents',
  'Satellite phone & helicopter rescue arrangements',
];

const shared = { formatsTitle: 'Levels of service', formats: SERVICE_LEVELS, closing: CLOSING, noun: 'expedition', servicesTitle: 'Every expedition includes', services: EXPEDITION_SERVICES };

export const EXPEDITION_DETAILS: Record<string, ProgramDetail> = {
  'k2-expedition': {
    eyebrow,
    intro: 'The world’s second-highest mountain, and for many climbers the greatest prize in mountaineering, at the head of the Baltoro glacier.',
    hero: 'hh-range-first-light.jpg',
    facts: [
      { value: '8,611 m', label: 'Summit' },
      { value: 'c. 60 days', label: 'Duration' },
      { value: 'Mid-June – mid-August', label: 'Season' },
      { value: 'Abruzzi Spur', label: 'Usual route' },
    ],
    overviewTitle: 'The savage mountain',
    overview: [
      'K-2 was first climbed in 1954 by an Italian expedition, and it remains harder and more dangerous than Everest: steeper, colder, further from help and exposed to sudden Karakoram storms. Most teams climb the Abruzzi Spur on the south-east ridge, through the House’s Chimney, the Black Pyramid and the Bottleneck below the summit snowfield.',
      'An attempt needs previous 8,000 m experience, strong technical skills on rock and ice, and patience. The approach alone is a week on the Baltoro glacier, and most of the expedition is spent waiting for a weather window.',
    ],
    itinerary: [
      { day: 'Days 1 – 4', title: 'Islamabad & Skardu', text: 'Briefing at the Ministry of Tourism, the flight to Skardu and final packing.' },
      { day: 'Days 5 – 13', title: 'The Baltoro approach', text: 'Jeep to Askole, then trek via Paiju, Urdukas and Concordia to K-2 Base Camp, acclimatizing on the way.' },
      { day: 'Days 14 – 52', title: 'Climbing period', text: 'Rotations to the higher camps, rope fixing and a summit push when the weather allows.' },
      { day: 'Days 53 – 60', title: 'Return', text: 'Walk out down the Baltoro to Askole, drive to Skardu and fly to Islamabad for debriefing.' },
    ],
    ...shared,
  },

  'broad-peak-expedition': {
    eyebrow,
    intro: 'The twelfth-highest mountain in the world, with a long summit ridge facing K-2 across the Godwin-Austen glacier.',
    hero: 'hh-moraine-valley.jpg',
    facts: [
      { value: '8,051 m', label: 'Summit' },
      { value: 'c. 45 days', label: 'Duration' },
      { value: 'Mid-June – early August', label: 'Season' },
      { value: 'West spur', label: 'Usual route' },
    ],
    overviewTitle: 'The broad peak of the Baltoro',
    overview: [
      'Broad Peak was first climbed in 1957 by an Austrian team of four, including Hermann Buhl and Kurt Diemberger, without oxygen or porters above base camp. The normal route up the west spur is less technical than K-2’s, which makes it a popular first Karakoram 8,000 m peak — but the summit ridge is long and the final traverse to the main summit catches many climbers out.',
      'Base camp lies on the moraine of the Godwin-Austen glacier, an hour or two from K-2 Base Camp, so some teams combine the two peaks in one season.',
    ],
    itinerary: [
      { day: 'Days 1 – 4', title: 'Islamabad & Skardu', text: 'Briefing, the flight to Skardu and final preparations.' },
      { day: 'Days 5 – 12', title: 'The Baltoro approach', text: 'Askole to Concordia over a week, and on to base camp.' },
      { day: 'Days 13 – 35', title: 'Climbing period', text: 'Acclimatization rotations and a summit push in good weather.' },
      { day: 'Days 36 – 45', title: 'Return', text: 'Walk out to Askole and drive to Skardu for the flight to Islamabad.' },
    ],
    ...shared,
  },

  'gasherbrum-expedition': {
    eyebrow,
    intro: 'Two 8,000 m peaks from one base camp at the head of the Baltoro — climb one, or both in a single season.',
    hero: 'hh-high-camp-dawn.jpg',
    facts: [
      { value: '8,080 m', label: 'Gasherbrum I' },
      { value: '8,035 m', label: 'Gasherbrum II' },
      { value: '45 – 55 days', label: 'Duration' },
      { value: 'Mid-June – early August', label: 'Season' },
    ],
    overviewTitle: 'Hidden Peak and its neighbour',
    overview: [
      'Gasherbrum I, also called Hidden Peak because it cannot be seen from the Baltoro, was first climbed by an American team in 1958. Gasherbrum II, first climbed by Austrians in 1956, is often thought the most approachable of the Karakoram’s 8,000 m peaks. They share a base camp on the Abruzzi glacier and the same icefall up to the high plateau of the Gasherbrum cirque.',
      'Climbers who acclimatize on Gasherbrum II often go on to attempt Gasherbrum I in the same expedition. We plan the longer itinerary for that.',
    ],
    itinerary: [
      { day: 'Days 1 – 4', title: 'Islamabad & Skardu', text: 'Briefing, the flight to Skardu and final preparations.' },
      { day: 'Days 5 – 13', title: 'The Baltoro approach', text: 'Askole to Concordia, then up the Abruzzi glacier to Gasherbrum base camp at about 5,000 m.' },
      { day: 'Days 14 – 37', title: 'Climbing period', text: 'Through the icefall to the camps of the Gasherbrum cirque, and summit attempts as the weather allows.' },
      { day: 'Days 38 – 45', title: 'Return', text: 'Walk out to Askole, drive to Skardu and fly to Islamabad. Allow up to ten more days for a double ascent.' },
    ],
    ...shared,
  },

  'nanga-parbat-expedition': {
    eyebrow,
    intro: 'The ninth-highest mountain on earth and the western anchor of the Himalaya, climbed from base camp in the Diamer valley.',
    hero: 'hh-peaks-dawn.jpg',
    facts: [
      { value: '8,126 m', label: 'Summit' },
      { value: 'c. 45 days', label: 'Duration' },
      { value: 'June – August', label: 'Season' },
      { value: 'Kinshofer route', label: 'Usual route' },
    ],
    overviewTitle: 'The naked mountain',
    overview: [
      'Nanga Parbat stands alone above the Indus, with an enormous height gain from its valleys to the summit. Hermann Buhl reached the top alone in 1953, after a long series of tragic German attempts. Its three faces — Rakhiot, Diamer and Rupal — each give a very different climb.',
      'Most expeditions today climb the Kinshofer route on the Diamer face: a steep, technical lower wall followed by long snow slopes to the summit. Base camp is reached in two or three days from the Karakoram Highway, so the approach is far shorter than on the Baltoro peaks. In 2000 we supported Reinhold Messner’s expedition to the mountain.',
    ],
    itinerary: [
      { day: 'Days 1 – 3', title: 'Islamabad & Chilas', text: 'Briefing in Islamabad, then by road to Chilas.' },
      { day: 'Days 4 – 6', title: 'Approach to base camp', text: 'Jeep to the road head and walk up the Diamer valley to base camp.' },
      { day: 'Days 7 – 40', title: 'Climbing period', text: 'Rotations on the Kinshofer wall and the upper slopes, and a summit push in good weather.' },
      { day: 'Days 41 – 45', title: 'Return', text: 'Walk out to the road head and drive back to Islamabad.' },
    ],
    ...shared,
  },

  'spantik-expedition': {
    eyebrow,
    intro: 'A 7,000 m peak with a non-technical normal route — a natural step up for climbers preparing for the 8,000 m peaks.',
    hero: 'hh-glaciated-ridge.jpg',
    facts: [
      { value: '7,027 m', label: 'Summit' },
      { value: 'c. 30 days', label: 'Duration' },
      { value: 'July – August', label: 'Season' },
      { value: 'South-east ridge', label: 'Usual route' },
    ],
    overviewTitle: 'The Golden Peak',
    overview: [
      'Spantik is known as the Golden Peak for the marble north-west face that glows at sunset above Nagar. The normal route climbs the long south-east ridge from the Chogolungma glacier, approached from the village of Arandu in Baltistan. It is a snow climb with sections of fixed rope on 45 – 50° slopes, and needs solid crampon and ice-axe skills rather than hard technical climbing.',
      'Previous experience on a 6,000 m peak is recommended. Three camps above base camp give a steady build-up of altitude before the summit day.',
    ],
    itinerary: [
      { day: 'Days 1 – 3', title: 'Islamabad & Skardu', text: 'Briefing, the flight to Skardu and final preparations.' },
      { day: 'Days 4 – 8', title: 'Approach to base camp', text: 'Jeep to Arandu, then walk up the Chogolungma glacier via Bolocho to base camp at about 4,300 m.' },
      { day: 'Days 9 – 24', title: 'Climbing period', text: 'Camps on the south-east ridge and a summit push in good weather.' },
      { day: 'Days 25 – 30', title: 'Return', text: 'Walk out to Arandu, drive to Skardu and fly to Islamabad.' },
    ],
    ...shared,
  },

  'laila-peak-expedition': {
    eyebrow,
    intro: 'A striking spear of snow and ice above the Gondogoro glacier in the Hushe valley — one of the most photographed peaks in the Karakoram.',
    hero: 'hh-trek-snow-group.jpg',
    facts: [
      { value: '6,096 m', label: 'Summit' },
      { value: 'c. 23 days', label: 'Duration' },
      { value: 'June – August', label: 'Season' },
      { value: 'North-west face', label: 'Usual route' },
    ],
    overviewTitle: 'Steep ice in the Hushe valley',
    overview: [
      'Laila Peak rises in an almost perfect point above the Gondogoro glacier. The normal route climbs a long, steep snow and ice face of up to 50 – 55°, with fixed ropes on the upper section. It is a serious climb for its height, best suited to climbers with alpine experience who want a technical 6,000 m summit.',
      'The approach is short — two days’ walk from Hushe — and base camp sits in meadows with views of Masherbrum, so there is plenty of time on the mountain.',
    ],
    itinerary: [
      { day: 'Days 1 – 3', title: 'Islamabad & Skardu', text: 'Briefing, the flight to Skardu and final preparations.' },
      { day: 'Days 4 – 6', title: 'Hushe to base camp', text: 'Drive via Khaplu to Hushe and walk via Saicho to base camp.' },
      { day: 'Days 7 – 17', title: 'Climbing period', text: 'Acclimatization, an advanced camp on the glacier and a summit attempt.' },
      { day: 'Days 18 – 23', title: 'Return', text: 'Walk out to Hushe, drive to Skardu and fly to Islamabad.' },
    ],
    ...shared,
  },

  'pastore-peak-expedition': {
    eyebrow,
    intro: 'A 6,000 m snow summit above the Baltoro, combined with K-2 Base Camp and the Gondogoro La — the ideal first Karakoram peak.',
    hero: 'hh-boulder-valley.jpg',
    facts: [
      { value: '6,209 m', label: 'Summit' },
      { value: 'c. 24 days', label: 'Duration' },
      { value: 'Mid-June – August', label: 'Season' },
      { value: 'Glacier & snow', label: 'Terrain' },
    ],
    overviewTitle: 'A summit with the K-2 trek',
    overview: [
      'Pastore Peak is a mostly non-technical snow climb above the upper Baltoro, with views of K-2, Broad Peak and the Gasherbrums from the top. We add it to the K-2 Base Camp and Gondogoro La trek, so you are already well acclimatized by the time you reach the mountain.',
      'You need good fitness and basic skills with crampons, ice axe and rope. Our climbing guide fixes lines where needed and leads the summit day.',
    ],
    itinerary: [
      { day: 'Days 1 – 11', title: 'To Concordia', text: 'Skardu, Askole and the Baltoro glacier to Concordia, with rest days for acclimatization.' },
      { day: 'Day 12', title: 'K-2 Base Camp', text: 'A visit to K-2 Base Camp, then on to the camp below Pastore Peak.' },
      { day: 'Days 13 – 16', title: 'Climbing period', text: 'A high camp and a summit attempt, with spare days for the weather.' },
      { day: 'Days 17 – 21', title: 'Over the Gondogoro La', text: 'Ali Camp, the Gondogoro La and down to Hushe.' },
      { day: 'Days 22 – 24', title: 'Skardu & Islamabad', text: 'Fly to Islamabad and onward travel.' },
    ],
    ...shared,
  },

  'trango-towers-expedition': {
    eyebrow,
    intro: 'Big-wall climbing on the Trango group above the Baltoro — the Nameless Tower and Great Trango, among the tallest granite walls on earth.',
    hero: 'hh-mountain-valley.jpg',
    facts: [
      { value: '6,286 m', label: 'Great Trango' },
      { value: '6,239 m', label: 'Nameless Tower' },
      { value: '35 – 45 days', label: 'Duration' },
      { value: 'June – August', label: 'Season' },
    ],
    overviewTitle: 'Granite on a grand scale',
    overview: [
      'The Trango towers rise straight out of the Trango glacier, a day off the Baltoro trail beyond Paiju. Their walls are well over a kilometre of steep granite, and every route on them is a serious, committing big-wall climb for experienced teams.',
      'We know the area well. Our association with Trango goes back to the German Trango Tower expedition of 1989 – 91, and we can help with portering loads of wall gear, base camp on the glacier and the paperwork that a climbing permit requires.',
    ],
    itinerary: [
      { day: 'Days 1 – 3', title: 'Islamabad & Skardu', text: 'Briefing, the flight to Skardu and final preparations.' },
      { day: 'Days 4 – 6', title: 'To Trango base camp', text: 'Jeep to Askole, then walk via Jhola and Paiju up onto the Trango glacier.' },
      { day: 'Days 7 – 32', title: 'Climbing period', text: 'Load carries to the foot of the wall and time on the route.' },
      { day: 'Days 33 – 38', title: 'Return', text: 'Walk out to Askole and drive to Skardu for the flight to Islamabad.' },
    ],
    ...shared,
  },
};
