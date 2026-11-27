import type { ProgramDetail } from '../data';

// Special Interest and Trip Organization program pages.
// Copy comes from the original himalayanholidays.com.pk pages, lightly edited; prices, fees
// and text copied from other publications have been left out.

export const SPECIAL_DETAILS: Record<string, ProgramDetail> = {
  /* ---------------------------------------------------------- Special Interest */
  harappa: {
    eyebrow: 'Special Interest',
    intro: 'The story of the Indus valley civilization — one of humanity’s oldest, rivalling Sumer and Egypt.',
    hero: 'prog-harappa.jpg',
    facts: [
      { value: 'Mid-3rd mill. BC', label: 'Rise of the cities' },
      { value: 'Indus valley', label: 'Region' },
      { value: '1856', label: 'First seals found' },
    ],
    overviewTitle: 'Humanity’s oldest civilization',
    overview: [
      'Civilization first developed in the Indus river valley, in present-day Pakistan, in the middle of the third millennium B.C. — more than a thousand years before it did in China. Usually called Harappan after its chief city, the civilization of the Indus valley rivals Sumer and Egypt as humanity’s oldest.',
      'Unlike China’s, it did not endure. Unable to survive natural catastrophes and the arrival of new peoples, Harappa vanished from history, and until the mid-19th century it was forgotten even by those who lived beside its sand-covered ruins. Important elements of Harappan society nevertheless passed to the later civilizations of the subcontinent.',
    ],
    sections: [
      {
        title: 'A land shaped by the Indus',
        text: [
          'Torrents of water from the Himalaya carved out the vast Indus river system. As the mountain streams reached the plains they branched into seven great rivers — five of which remain today — before converging to form the Indus, which runs south-west to the Arabian Sea. Fed by snowmelt and monsoon rains, they carried rich soil that made the plains ideal for farming and dense settlement.',
          'In Harappan times the lower Indus plains were green and heavily forested, with plentiful game and pasture. Long before the first Harappan cities, farming villages here grew wheat and barley, made bronze tools and mirrors, and produced fine pottery decorated with bulls and fish. The long-horned bull remained a central image of Harappan culture. Small clay carts with wheels found at early village sites may be some of the earliest children’s toys yet discovered.',
        ],
      },
      {
        title: 'Decline and what followed',
        text: [
          'Between about 1500 and 1000 B.C., as the great cities of the Indus crumbled, new pastoral peoples from Central Asia moved into the plains and on towards the Ganges. Relying on herds of cattle, they had little use for the irrigation works of the Indus valley, and the cities were not rebuilt.',
          'Over the following centuries these groups settled and took up farming, and by the 6th century B.C. a renewed civilization was emerging in South Asia — marked by great world religions such as Hinduism and Buddhism, and by a revival of trade, cities and art.',
        ],
      },
    ],
    closing: {
      title: 'Rediscovery',
      text: [
        'In the 1850s the British were building railway lines through the Indus valley, and workers took bricks for the track bed from the mounds of long-abandoned cities. In 1856 General Alexander Cunningham, later head of the Archaeological Survey of India, visited one of these sites and was given soapstone seals carved with a bull and an unknown script.',
        'Convinced the finds were ancient, Cunningham went on to ensure the full-scale excavation of what came to be recognized as one of the earliest and most mysterious of all human civilizations.',
      ],
    },
    noun: 'tour',
    servicesTitle: 'We can arrange',
    services: [
      'Meet & assist at the airport',
      'Hotel bookings and meals',
      'Cars, vans or coaches throughout',
      'Local guides at the sites',
    ],
  },

  'bhir-mound-taxila': {
    eyebrow: 'Special Interest',
    intro: 'Nine days through the Buddhist heritage of Gandhara — Taxila, Peshawar, Takht-i-Bahi and the Swat valley.',
    hero: 'prog-bhir.jpg',
    facts: [
      { value: '9 days', label: 'Duration' },
      { value: '6th century B.C.', label: 'Oldest layer' },
      { value: '39 km', label: 'Taxila from Islamabad' },
      { value: 'Taxila · Swat', label: 'Highlights' },
    ],
    overviewTitle: 'The oldest city of Taxila',
    overview: [
      'The Bhir Mound is the oldest of the ruins of Taxila, in Punjab. It was excavated by Sir John Marshall from 1913 to 1925, with further work by Sir Mortimer Wheeler in 1944–45, Dr. Mohammad Sharif in 1966–67, and more recent excavations in 1998–2000 and 2002.',
      'The ruins form an irregular shape about 1 km from north to south and 600 m from east to west. The oldest layer dates from the 6th and 5th centuries B.C.; the second from the 4th century B.C., when Alexander the Great arrived; the third from the Mauryan kings of the 3rd century B.C.; and the top layer from the period after. The streets were narrow and haphazard, and the houses had no outside windows — 15 to 20 rooms opened onto an inner courtyard.',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrive in Islamabad', text: 'Transfer to your hotel for the night.' },
      { day: 'Day 2', title: 'Taxila — museum, Bhir Mound & Dharmarajika', text: 'Drive to Taxila and visit its museum, with a rich collection of Gandhara art. After lunch, explore the Bhir Mound — a bustling city from the 6th century B.C. until Alexander arrived in 326 B.C. and was welcomed by its ruler, King Ambhi — and the Dharmarajika Stupa, a relic stupa built by the Mauryan emperor Ashoka in the 3rd century B.C. Overnight in Taxila.' },
      { day: 'Day 3', title: 'Sirkap, Jaulian & Mohra Muradu, then Peshawar', text: 'Visit Sirkap, the planned city of the Bactrian Greeks, with its columns and double-headed eagle; then Jaulian, a monastery where around 150 monks once studied, and Mohra Muradu. After lunch drive the historic Grand Trunk Road to Peshawar — the route of traders, travellers and invaders from Alexander to the Mughals and the British.' },
      { day: 'Day 4', title: 'Peshawar', text: 'The Peshawar Museum, with galleries on Gandhara, the tribes of the North West Frontier, and the Kalash and Chitral. In the afternoon, the historic Qissa Khwani — the storytellers’ bazaar — where traders once swapped tales over tea while their horses and camels rested in the caravanserais.' },
      { day: 'Day 5', title: 'To Swat via Charsadda & Takht-i-Bahi', text: 'Drive via Charsadda — ancient Pushkalavati, capital of Gandhara — and Shahbaz Garhi, with its Kharoshthi inscriptions from the age of Ashoka, to the hilltop monastery of Takht-i-Bahi. Continue over the Malakand Pass, where a young Winston Churchill served, to Swat.' },
      { day: 'Day 6', title: 'Swat', text: 'A full day at the Swat Museum and the valley’s Buddhist sites.' },
      { day: 'Day 7', title: 'Return to Islamabad', text: 'Drive back via the Malakand Pass, Nowshera and Attock.' },
      { day: 'Day 8', title: 'Mankiala Stupa & Rohtas Fort', text: 'Excursion to the Mankiala Stupa, standing alone on the Potohar plateau at the eastern edge of Gandhara, then on to Rohtas Fort, built by Sher Shah Suri, with the Haveli Man Singh and its great gates.' },
      { day: 'Day 9', title: 'Islamabad & Rawalpindi, departure', text: 'Sightseeing in the twin cities — Rawalpindi’s truck-art market, the Lok Virsa heritage museum and the Daman-e-Koh viewpoint — before your evening flight.' },
    ],
    noun: 'tour',
    servicesTitle: 'Included on this tour',
    services: [
      'Meet & assist at Islamabad airport',
      'Hotels in Islamabad, Taxila, Peshawar & Swat',
      'Transport throughout',
      'Guided visits to museums and sites',
    ],
  },

  'wildlife-watching-expedition': {
    eyebrow: 'Special Interest · Wildlife',
    intro: 'Eleven winter days across Gilgit-Baltistan, from Khunjerab Pass to the slopes below Nanga Parbat, looking for snow leopard, Astore markhor, Ladakh urial and Himalayan ibex.',
    hero: 'wild-ibex-snow-slope.jpg',
    facts: [
      { value: '11 days', label: 'Duration' },
      { value: '20 – 30 Dec 2027', label: 'Departure' },
      { value: '4,693 m', label: 'Khunjerab Pass' },
      { value: 'Hotels & camping', label: 'Style' },
    ],
    overviewTitle: 'Winter in Gilgit-Baltistan',
    overview: [
      'The route runs Skardu – Hunza – Sost – Khunjerab Pass – Bunji – Ramghat – Sarkond. December is a good time for wildlife here. During the winter rut, many mountain species come down to lower slopes, where they can be easier to find.',
      'The expedition begins in Upper Hunza and Khunjerab National Park, where ibex and snow leopard live, then moves to Bunji, where the Karakoram, Himalaya and Hindu Kush meet. There, nights are spent camping at Ramghat and Hosidass, close to Astore markhor and Ladakh urial.',
    ],
    sections: [
      {
        title: 'Wildlife we look for',
        text: [
          'Snow leopard · Astore markhor · Ladakh urial · Himalayan ibex · Himalayan lynx · Himalayan grey wolf · Golden eagle and other Himalayan birdlife.',
          'Our wildlife guides work with local conservation communities and wildlife trackers in the villages along the route to learn about recent tracks and sightings.',
        ],
      },
    ],
    itinerary: [
      { day: 'Day 1 · 20 Dec', title: 'Islamabad – Skardu – Karimabad (Hunza)', text: 'Take an early morning flight (PK 451) to Skardu. National Geographic has called it one of the most beautiful mountain flights in the world. The 45-minute flight crosses the Himalaya, Karakoram and Hindu Kush and passes Nanga Parbat. On a clear day you can see K2, Broad Peak and the Gasherbrums. From Skardu, drive through Astak Nala to join the Karakoram Highway at Alam Bridge. Stop at Partab Pul, where the three ranges meet, then bypass Gilgit and continue into Hunza. Break at the Rakaposhi viewpoint (7,788 m) before reaching the hotel in Karimabad.' },
      { day: 'Day 2', title: 'Karimabad – Sost', text: 'Drive through Upper Hunza past Attabad Lake, Gulmit and Passu. There are excellent chances to see Himalayan ibex along the Karakoram Highway, especially around Khyber and Morkhun villages in Upper Gojal. Dinner and overnight in Sost.' },
      { day: 'Day 3', title: 'Sost – Khunjerab Pass – Sost', text: 'Spend a full day in Khunjerab National Park and at Khunjerab Pass, one of the highest international border crossings in the world. Scan the mountain slopes for the elusive snow leopard, guided by local trackers and conservation communities. Return to Sost.' },
      { day: 'Day 4', title: 'Sost – Gilgit', text: 'Visit Borith Lake and the scenery around Passu, then stop at the Rakaposhi viewpoint for photography. Dinner and overnight at the Gilgit Serena.' },
      { day: 'Day 5', title: 'Gilgit – Bunji – Ramghat', text: 'Stop at the viewpoint over the junction of the Karakoram, Himalaya and Hindu Kush, and at the historic Partab Bridge, built in 1890. Have lunch in Bunji, then set up camp at Ramghat and watch the sun set over Nanga Parbat. Bunji is home to Astore markhor, Ladakh urial, ibex, snow leopard, lynx, grey wolf and golden eagle.' },
      { day: 'Day 6', title: 'Ramghat – full-day wildlife tracking', text: 'Start early to see sunrise on Nanga Parbat, then spend the day tracking along the slopes and water channels around Ramghat. The focus is Astore markhor and Ladakh urial, which come down lower in winter. Guides point out tracks, feeding areas and good places to watch from. Overnight camping.' },
      { day: 'Day 7', title: 'Ramghat – Nilidar – Ramghat', text: 'A day hike towards Nilidar, mainly looking for Ladakh urial. There is also a chance of snow leopard signs and tracks, and good mountain photography along the way. Return to camp at Ramghat.' },
      { day: 'Day 8', title: 'Ramghat – Hosidass', text: 'Drive to Hosidass, looking for wildlife along the way, and set up camp in a quiet mountain setting.' },
      { day: 'Day 9', title: 'Hosidass – Sarkond – Hosidass', text: 'Hike to Sarkond, near the mountain bend PIA pilots call the “Zolu Bend”. A small lake and the surrounding habitat offer birdwatching, wildlife watching and landscape photography. Overnight in tents at Hosidass or Sarkond, depending on the weather.' },
      { day: 'Day 10', title: 'Hosidass – Skardu', text: 'Return to Skardu on the Jaglot–Skardu Road through Astak Nala, Dambudas and Kachura, with wide views of the mountains and valleys. Dinner and overnight at a hotel in Skardu.' },
      { day: 'Day 11 · 30 Dec', title: 'Skardu – Islamabad', text: 'Transfer to Skardu Airport for the flight back to Islamabad. End of the expedition.' },
    ],
    gallery: {
      title: 'From our wildlife trips',
      photos: [
        { file: 'wild-snow-leopard-cubs.jpg', alt: 'Two snow leopard cubs at an ibex kill' },
        { file: 'wild-snow-leopard-portrait.jpg', alt: 'Snow leopard portrait' },
        { file: 'wild-ibex-snow-slope.jpg', alt: 'Himalayan ibex herd on a snowy slope' },
        { file: 'wild-ibex-boulders.jpg', alt: 'Ibex moving through boulders' },
        { file: 'wild-ibex-thicket.jpg', alt: 'Ibex males at the edge of a winter thicket' },
      ],
    },
    closing: {
      title: 'Wildlife disclaimer',
      text: [
        'Wildlife sightings are never guaranteed. These locations are chosen because the species live there, but whether you see them depends on the weather, animal movements, habitat conditions and the latest information from local trackers.',
      ],
    },
    noun: 'expedition',
    servicesTitle: 'Expedition at a glance',
    services: [
      'Flights Islamabad – Skardu – Islamabad',
      'Hotel nights in Karimabad, Sost, Gilgit & Skardu',
      'Five nights camping at Ramghat & Hosidass',
      'Wildlife guides & local trackers',
      'Khunjerab National Park & Khunjerab Pass',
    ],
  },

  'snow-leopard-photo-safari': {
    eyebrow: 'Special Interest',
    intro: 'A camping trek above the Indus near Gilgit, in the home of the snow leopard and Astore markhor, facing Nanga Parbat.',
    hero: 'prog-leopard.jpg',
    facts: [
      { value: '8 days', label: '5 days trekking' },
      { value: 'Moderate', label: 'Grade' },
      { value: '2,500 – 4,200 m', label: 'Altitude' },
      { value: 'Full-board camping', label: 'Style' },
    ],
    overviewTitle: 'Wildlife of the high valleys',
    overview: [
      'Snow leopards live between 3,000 and 5,400 meters, where the climate is cold and dry and the slopes are sparsely covered with grasses and shrubs. They prefer steep, broken terrain — cliffs, rocky outcrops and ravines — that gives them cover and clear views of their prey, and often travel along ridgelines and cliff bases.',
      'The valleys that branch off the Indus around Gilgit, Skardu and Astore are also home to the Astore markhor — a flare-horned markhor with wider horn curves than the Kashmir markhor — as well as blue sheep and wolves.',
      'Expect average hikes of 4 to 5 hours, breathtaking scenery and uninterrupted views of Nanga Parbat. Previous trekking experience helps, and we do not recommend this trip for anyone with chronic conditions such as epilepsy or heart disease.',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Fly to Gilgit, drive to Ramghat', text: 'Early flight to Gilgit, then jeeps to Ramghat via Bunji, stopping where the Himalaya, Karakoram and Hindukush ranges meet. Set up cameras and gear, then a barbecue dinner and the night in camp.' },
      { day: 'Day 2', title: 'Hike to Neelidar', text: 'A four-hour hike to camp at Neelidar. In the evening your guide takes you to a spring where markhor come to drink, and the sun sets on Nanga Parbat, Rakaposhi, Haramosh and the surrounding peaks.' },
      { day: 'Day 3', title: 'Akalo Tamo day hike', text: 'Wake to the first light on Nanga Parbat while the valley is still dark — one of the finest sunrises in the Himalaya. A five-hour hike to Akalo Tamo to explore and photograph, then back to camp.' },
      { day: 'Day 4', title: 'Mishikhand day hike', text: 'A day hike to Mishikhand, returning to Neelidar for the night.' },
      { day: 'Day 5', title: 'Back to Ramghat & Gilgit', text: 'Trek down to Ramghat, where the jeeps wait for the drive to a hotel in Gilgit.' },
      { day: 'Final day', title: 'Fly to Islamabad', text: 'Transfer to Gilgit airport for the flight back to Islamabad.' },
    ],
    gallery: {
      title: 'From our wildlife trips',
      photos: [
        { file: 'wild-snow-leopard-cubs.jpg', alt: 'Two snow leopard cubs at an ibex kill' },
        { file: 'wild-snow-leopard-portrait.jpg', alt: 'Snow leopard portrait' },
        { file: 'wild-ibex-snow-slope.jpg', alt: 'Himalayan ibex herd on a snowy slope' },
      ],
    },
    noun: 'safari',
    servicesTitle: 'Included on this safari',
    services: [
      'Flights between Islamabad & Gilgit',
      'Jeep transfers',
      'Shina-speaking local guides',
      'Camping with full-board meals',
      'Hotel night in Gilgit',
    ],
  },

  'endangered-species': {
    eyebrow: 'Special Interest',
    intro: 'Why rare plants and animals matter — and how protecting their habitat keeps them alive.',
    hero: 'hh-markhor.jpg',
    facts: [
      { value: 'Habitat loss', label: 'Biggest threat' },
      { value: 'Habitat protection', label: 'Key to survival' },
    ],
    overviewTitle: 'Treasures of our natural heritage',
    overview: [
      'Rare, endangered and threatened plants and animals are part of our natural heritage that is declining rapidly or on the verge of vanishing. They exist in such small numbers that they may be lost forever unless we act quickly to stop their decline.',
      'They matter not only because they are beautiful, but because they already serve us — cleaning the air, regulating weather and water, controlling crop pests and diseases, and offering a vast genetic library. Scientists believe most of the world’s species have not even been described, and any one of them may hold values yet undiscovered: a new medicine, or a disease-resistant crop.',
    ],
    formatsTitle: 'Why species become endangered',
    formats: [
      { name: 'Habitat loss', length: 'Threat 01', text: ['Usually the most important cause. Highly specialized species — and those that need several habitats close together — are the most vulnerable, and a habitat does not have to be destroyed completely to become useless to them.'] },
      { name: 'Exploitation', length: 'Threat 02', text: ['Before conservation laws, many animals were hunted for food or fur, and some were driven to extinction.'] },
      { name: 'Disturbance', length: 'Threat 03', text: ['The constant presence of people and machines can drive animals away even when their habitat is intact — and it is most harmful during the nesting season.'] },
    ],
    closing: {
      title: 'What are the solutions?',
      text: [
        'Habitat protection is the key: a species cannot survive without a home. The first step is to identify where vanishing species are found; the second is to plan, case by case, how each species and its habitat can best be protected and managed so that it stays healthy.',
      ],
    },
    noun: 'tour',
    servicesTitle: 'We can arrange',
    services: [
      'Local guides',
      'Transport, including four-wheel jeeps',
      'Permits',
      'Tents and camping equipment',
    ],
  },

  'wildlife-photography': {
    eyebrow: 'Special Interest',
    intro: 'Hunting with a camera, not a gun — and small actions that add up to protecting wildlife.',
    hero: 'prog-bear.jpg',
    facts: [
      { value: 'Camera only', label: 'Hunting' },
      { value: 'Leave no trace', label: 'Approach' },
    ],
    overviewTitle: 'Every action counts',
    overview: [
      'It is easy to feel overwhelmed in the face of species loss and habitat destruction. The problem is large and complex, and it is common to feel powerless. Yet everything we do matters — our seemingly small actions add up to a lot.',
    ],
    formatsTitle: 'How you can help',
    formats: [
      { name: 'Protect wildlife habitat', length: '01', text: ['Deforestation, over-grazing and development cause irreversible change — erosion, desertification and altered local climates. Protecting habitat protects whole communities of animals at once. Joining a conservation organization is one of the best ways to support that work.'] },
      { name: 'Reduce the threat of invasive species', length: '02', text: ['Non-native species compete with native ones for food and habitat, and can prey on them directly. Planting native species helps.'] },
      { name: 'Recycle and consume less', length: '03', text: ['Reusing, recycling and using less energy all take some of the burden off natural resources.'] },
      { name: 'Minimize herbicides and pesticides', length: '04', text: ['They break down slowly and build up in soils and through the food chain. Amphibians are especially vulnerable.'] },
      { name: 'Slow down when driving', length: '05', text: ['Roads divide habitat and are a constant hazard to animals crossing them — keep an eye out for wildlife.'] },
      { name: 'Share your enthusiasm', length: '06', text: ['Encourage others to learn about nature, enjoy watching wildlife and value the habitats and species we share the planet with.'] },
    ],
    noun: 'tour',
    servicesTitle: 'We can arrange',
    services: [
      'Local guides',
      'Transport, including four-wheel jeeps',
      'Permits for filming and photography',
      'Tents and camping equipment',
    ],
  },

  /* --------------------------------------------------------- Trip Organization */
  'trip-organization': {
    eyebrow: 'Trip Organization',
    intro: 'How a day on one of our treks runs, who looks after you, and what to pack.',
    hero: 'hh-003.jpg',
    facts: [
      { value: '6:00 – 6:30 am', label: 'Bed-tea' },
      { value: 'Above 2,500 m', label: 'Acclimatize from' },
      { value: '40 – 45 litres', label: 'Daypack' },
    ],
    overviewTitle: 'A day on trek',
    overview: [
      'Your guide will brief the group in Rawalpindi on the exact arrangements for the trip. The following day we plan to fly to Skardu; if bad weather grounds the flight, we travel by road instead.',
      'On the trek a routine soon settles in. Bed-tea arrives at 6:00 – 6:30 am, with time to pack your kitbag before a breakfast of porridge or cornflakes, eggs, local breads, tea and coffee. Most walking is done in the morning, with an hour’s break for lunch — juice or hot drinks, biscuits, tinned fish, pâté, cheese, dried fruit and nuts.',
      'We aim to reach camp by mid to late afternoon, leaving time to relax and enjoy the mountains. Hot drinks follow soon after arrival, and dinner at around 7 pm is typically soup, a mutton or vegetable curry with roti, and dessert. Evenings are spent chatting in the mess tent before bed by about 9:30. At altitude the days are longer — 7 to 10 hours — but there is always plenty of good food, whether a packed lunch or a picnic.',
    ],
    sections: [
      {
        title: 'Your team',
        text: [
          'Experienced Himalayan Holidays guides lead every expedition — mountaineers who have guided many trips in the area. The cook and his crew are equally at home in the mountains, and porters carry all our supplies, since little or nothing can be bought along the way.',
        ],
      },
      {
        title: 'Acute mountain sickness',
        text: [
          'Above 2,500 meters the body has to adjust to the thinner air, so our treks are structured to ascend slowly and allow acclimatization. Even so, you may notice headache, tiredness, disturbed sleep, loss of appetite or nausea, shortness of breath, a cough, palpitations or swelling of the hands and face.',
          'All our guides have extensive first-aid training — tell your guide straight away about any of these symptoms. The only cure for acute mountain sickness is to descend, and your guide has final responsibility and may ask you to go down if symptoms persist.',
        ],
      },
    ],
    formatsTitle: 'What to pack',
    formats: [
      { name: 'Footwear', length: 'Boots & more', text: ['Sturdy, well broken-in leather walking boots (or lightweight boots with a waterproof lining) for rugged moraine and river crossings, plus lighter shoes for easy ground and camp, sandals for river crossings, and snow gaiters. Bring 3 pairs of light socks and 2 pairs of thick wool or synthetic.'] },
      { name: 'Clothing', length: 'Layers', text: ['Thermal underwear, 2–3 collared cotton T-shirts and a long-sleeved shirt, walking trousers, warm fleece or wool trousers for camp, a wool jumper and a fleece jacket. A fully waterproof hooded jacket and over-trousers, thermal and wool gloves or mitts, a fleece hat or balaclava, a sunhat and a cotton scarf. In a Muslim country, clothing should be long and loose for men and women alike.'] },
      { name: 'Equipment', length: 'Gear', text: ['A four-season sleeping bag, a 45-litre daypack with a good waist harness, sunglasses with full UV protection, a headlamp with spare batteries, two 1-litre water bottles, a basic first-aid kit, sun block and lip salve, toiletries, and a sleeping mat for extra comfort. Cards or a book help on bad-weather days — and a treat from home for the group is always welcome.'] },
    ],
    closing: {
      title: 'What you carry',
      text: [
        'On the trail, carry extra warm clothing, a rain jacket, at least a litre of water (two at times), your camera, valuables and any personal medication or sun protection. A roomy rucksack with a good waist harness and shoulder straps makes trekking far more enjoyable.',
      ],
    },
    noun: 'trip',
    servicesTitle: 'On every trek',
    services: [
      'Group briefing in Rawalpindi',
      'Experienced mountain guides',
      'Cook and kitchen crew',
      'Porters for all supplies',
      'Three meals a day plus hot drinks',
      'First-aid trained leaders',
    ],
  },

  'vip-airport-meet-greet': {
    eyebrow: 'Trip Organization',
    intro: 'We take the hassle out of arriving and departing — no long lines, no waiting for bags.',
    hero: 'prog-airport.jpg',
    facts: [
      { value: 'Islamabad', label: 'Airport' },
      { value: 'Arrivals & departures', label: 'Service' },
    ],
    overviewTitle: 'From the gate to your hotel',
    overview: [
      'Our experienced, well-connected airport concierges meet arriving and departing passengers and look after the formalities for them — check-in, long lines, customs and waiting for baggage become a thing of the past.',
    ],
    formatsTitle: 'How it works',
    formats: [
      { name: 'On arrival', length: 'Arrivals', text: ['Our representative meets you on arrival at the VIP lounge. While you enjoy a tea or coffee, we take care of immigration and customs and collect your luggage, then escort you to your car or hotel.'] },
      { name: 'On departure', length: 'Departures', text: ['We meet you at the airport and assist with check-in and the formalities, so you can skip the queues.'] },
    ],
    noun: 'service',
    servicesTitle: 'The service includes',
    services: [
      'Meet & greet at the VIP lounge',
      'Immigration and customs handled for you',
      'Baggage collection',
      'Escort to your transport or hotel',
      'Check-in assistance on departure',
    ],
  },

  'expedition-logistics': {
    eyebrow: 'Trip Organization',
    intro: 'Climbing permits, liaison officers, cargo, base camp staff and porters — we handle the logistics so you can focus on the mountain.',
    hero: 'prog-baltoro.jpg',
    facts: [
      { value: 'Above 6,000 m', label: 'Permit required' },
      { value: '3 months ahead', label: 'Apply' },
      { value: '≈ 1 month', label: 'Clearance' },
    ],
    overviewTitle: 'From permit to base camp',
    overview: [
      'A climbing permit is required for all peaks above 6,000 meters. We hold details of every peak and the rules and regulations for climbing them, and the first step towards your expedition is applying for that permit.',
      'You can apply through the Pakistan High Commission in your home country, or send the application to us and we will follow it up. If you are unsure how to fill in any item on the form, leave it — we will complete it in line with the rules. We keep you updated throughout, and don’t charge for this.',
    ],
    sections: [
      {
        title: 'The permit process',
        text: [
          'Send your application at least three months before you arrive. Clearance by all the authorities takes about a month, and our expedition department follows it up until the Ministry of Tourism issues the permit. The application must name the route you will attempt — ask us if you need help.',
          'A royalty fee is paid to obtain the permit, either at a Pakistan embassy or through us into the Government of Pakistan treasury. Send particulars of all expedition members at least a month in advance; members added later can be cleared urgently up to a week before arrival, so no time is lost in Islamabad. Please confirm your arrival date so that the liaison officer can be requested.',
          'If an expedition is cancelled or postponed, the royalty is forfeited and cannot be refunded or carried forward — unless the government itself cancels the permit.',
        ],
      },
      {
        title: 'Rules for expeditions',
        text: [
          'The Government of Pakistan sends a liaison officer with every expedition to peaks between 6,000 and 8,611 meters; the expedition covers his food, accommodation, transport and a standard kit. We arrange the expedition leader’s meeting with the liaison officer and the Ministry of Tourism.',
          'A helicopter rescue bond is required from the aviation authority, or a guarantee from your embassy, and a refundable environment bond is returned once the liaison officer certifies that the team has left the mountain clean.',
          'Walkie-talkies and radios may be used in the mountains; satellite phones need a prior licence. Aerial photography is allowed after informing the pilot, and video and still cameras may be used in the mountains — except at forbidden zones and buildings. Commercial filming needs prior permission. Please do not photograph women.',
          'Equipment sent as cargo must be declared in triplicate with values. Non-consumable equipment is duty-free as long as you take it home, and consumables are duty-free when used for their intended purpose; anything unused must be re-exported.',
        ],
      },
    ],
    formatsTitle: 'What we arrange',
    formats: [
      { name: 'Permits & formalities', length: 'Paperwork', text: ['Climbing permit and all documentation with the Ministry of Tourism, briefing and de-briefing, and the liaison officer’s food, insurance and hotels. Invitation letters for your visa if needed.'] },
      { name: 'Hotels & transport', length: 'Travel', text: ['Hotels in Islamabad, Chilas and Skardu; airport transfers; buses, vans and 4×4 jeeps with all expedition luggage; and the domestic flight between Islamabad and Skardu, weather permitting.'] },
      { name: 'Camp & kitchen', length: 'Base camp', text: ['Two-person tents on the trek and at base camp, mattresses, toilet tent, mess tent with tables and chairs, cooking pots, utensils and lamps — with breakfast, lunch and dinner, soup, dessert and hot drinks.'] },
      { name: 'Staff & porters', length: 'Team', text: ['A guide all the way to base camp who deals with porters and local help; a head cook, assistant and helpers (for a typical 10–15 member team) and a base camp manager for larger groups; and porters for food, camping and climbing gear. High-altitude porters on request.'] },
      { name: 'Cargo & luggage', length: 'Logistics', text: ['Cargo cleared before you arrive, stored in our logistics store, and documented for export after the expedition.'] },
      { name: 'Complimentary extras', length: 'Free of charge', text: ['Mail delivery to base camp, reconfirmation of international flights, and processing of a satellite phone permit if required.'] },
    ],
    closing: {
      title: 'Not included',
      text: [
        'International flights and airport taxes, cargo and customs charges, helicopter rescue, beverages and laundry, sleeping bags, high-altitude porters and food above base camp, and climbing equipment. Some of these can be arranged on request — ask us before you arrive.',
      ],
    },
    noun: 'expedition',
    servicesTitle: 'Our full-board package',
    services: [
      'Climbing permit & all formalities',
      'Liaison officer arrangements',
      'Hotels, transport & domestic flight',
      'Tents, kitchen & meals',
      'Cook, guide & porters',
      'Cargo clearance & storage',
    ],
  },
};
