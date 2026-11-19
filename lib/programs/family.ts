import type { ProgramDetail } from '../data';
import { ATTABAD, KHUNJERAB, SAIFUL_MULUK } from '../tripPhotos';

// Family Holidays programs. Copy comes from the original himalayanholidays.com.pk pages, lightly edited;
// passages lifted from foreign organisations (fire services, curriculum bodies) are rewritten generically.

export const FAMILY_DETAILS: Record<string, ProgramDetail> = {
  'children-outdoor-education': {
    eyebrow: 'Outdoor Education',
    intro: 'Camp school programs that take learning outside the classroom — building self-management, teamwork and self-esteem through direct experience.',
    hero: 'hh-004.jpg',
    facts: [
      { value: '4 camp schools', label: 'Across Pakistan' },
      { value: 'School groups', label: 'For' },
      { value: 'Khanpur · Gilgit', label: 'Camps include' },
    ],
    overviewTitle: 'We borrow this land from our children',
    overview: [
      'We don’t inherit this land from our ancestors — we borrow it from our children. Himalayan Holidays Outdoor Education runs four camp schools, at Khanpur, Gilgit, Karor and Nathiagali.',
      'We believe that living together away from home and school gives students new experiences through which they best develop self-management skills, interpersonal skills and self-esteem.',
      'Our aim is to provide high-quality experiential learning that equips students to deal effectively with the opportunities and challenges of a changing world. Camp school programs complement classroom teaching: they deepen students’ understanding of concepts, processes and issues from the school curriculum through direct experience and observation outside the classroom.',
    ],
    formatsTitle: 'What the programs build',
    formats: [
      { name: 'Values education', length: 'Every camp', text: ['Values-based activities underpin the whole camping experience — the pursuit of knowledge, setting high personal standards, and self-acceptance and respect.'] },
      { name: 'Respect for others', length: 'Every camp', text: ['Getting along with others, being connected and having empathy — and a sense of social and civic responsibility, where every student feels part of the community and able to contribute.'] },
      { name: 'Environmental responsibility', length: 'Every camp', text: ['Living in the environment with minimal impact, caring for it and understanding the need for sustainability.'] },
      { name: 'Reflection and growth', length: 'Every camp', text: ['Inclusive activities that balance the physical, intellectual, emotional and ethical sides of personal development, and build habits of thinking and reflection.'] },
    ],
    closing: {
      title: 'Qualified camp staff',
      text: ['Camp school managers are qualified teachers accredited in first aid and aquatic safety. They help design a program for each group and tailor activities to the theme of each camp.'],
    },
    noun: 'program',
    servicesTitle: 'Every camp includes',
    services: [
      'Camp school accommodation',
      'Programs designed with your school',
      'First-aid trained camp managers',
      'Outdoor and team activities',
      'Meals at camp',
      'Transport arranged on request',
    ],
  },

  'bushfire-awareness': {
    eyebrow: 'Safety Education',
    intro: 'Practical fire-safety know-how for families and campers — how to light fires safely, protect a home, and what to do when a fire comes close.',
    hero: 'hh-022.jpg',
    facts: [
      { value: 'Families & campers', label: 'For' },
      { value: 'Practical skills', label: 'Focus' },
    ],
    overviewTitle: 'Safety starts with you',
    overview: [
      'Fire services and rescue teams provide help in many emergencies, including bushfires — but the first responsibility for the safety of lives and property lies with each of us. This program covers simple, practical steps that protect your family, your home and your campsite.',
      'Wherever you are, follow local fire regulations: in dry, hot periods the lighting of fires is often restricted or banned altogether, and those rules must always be obeyed.',
    ],
    sections: [
      {
        title: 'Campfires and cooking fires',
        text: [
          'When fires are banned, campfires, solid-fuel barbecues and ovens must not be lit. A gas or electric barbecue may be safe to use if it is under the direct control of an adult, the ground for three metres around it is cleared of anything that could burn, and water is close at hand.',
          'At other times, light a campfire only in a proper fireplace, or on a site with at least three metres cleared of combustible material. An adult must be in attendance at all times, and the fire must be completely put out before you leave. Never burn household rubbish, food waste, building materials or industrial waste.',
        ],
      },
      {
        title: 'How to protect your home',
        text: [
          'Clear dry grass, thick undergrowth, dead leaves and branches from around the house, and keep gutters and roofs free of leaf debris. Prepare firebreaks — a well-watered lawn works well — and move woodpiles, paper, boxes and wooden furniture away from the walls. Make sure gas cylinders vent away from the house.',
          'Keep the fire brigade’s number by the phone, enough water and hoses long enough to reach every side of the house, and buckets, mops, ladders, rakes and shovels together in one place. Have a battery radio and torch ready in case the power fails, and agree a fire plan for every member of the family, including pets and animals. If the authorities order you to evacuate, you must go.',
        ],
      },
    ],
    closing: {
      title: 'What to do during a fire',
      text: [
        'Listen to the radio for news of the fire rather than calling the emergency services for information. Dress in protective clothing and drink water often. Hose down the house and garden, especially on the side facing the fire; block downpipes and fill gutters with water, and put wet towels against gaps under doors and windows.',
        'As the fire gets close, go inside and stay there until it has passed, checking the roof space for small spot fires. Afterwards, patrol your property and put out any spot fires started by flying embers.',
      ],
    },
    noun: 'program',
    servicesTitle: 'The program covers',
    services: [
      'Safe campfires and cooking fires',
      'Preparing a home for fire season',
      'A family fire plan',
      'What to do during a fire',
      'Checking and patrolling afterwards',
    ],
  },

  'school-holidays': {
    eyebrow: 'Family Holidays',
    intro: 'Holiday programs where every child matters — adventure, structure and fun that help young people stay healthy, stay safe and achieve.',
    hero: 'hh-007.jpg',
    facts: [
      { value: 'Young people', label: 'For' },
      { value: 'School holidays', label: 'When' },
      { value: '5 outcomes', label: 'Our approach' },
    ],
    overviewTitle: 'Every child matters',
    overview: [
      'Our school holiday programs are built around five outcomes we want for every child and young person, whatever their background or circumstances. The outcomes reinforce one another, so we take a whole-person approach to each of them.',
    ],
    formatsTitle: 'Five outcomes',
    formats: [
      { name: 'Stay healthy', length: 'Outcome 1', text: ['Our programs help young people build a positive self-image. The adventurous activities that develop minds also develop bodies — fun, healthy exercise that encourages a positive view of being active — and we provide food, living standards and routines that promote a healthy lifestyle.'] },
      { name: 'Stay safe', length: 'Outcome 2', text: ['Experiential learning is at the heart of what we do. We help young people understand physical and social boundaries and become risk-aware rather than risk-averse, and we can provide basic first-aid advice and training.'] },
      { name: 'Enjoy and achieve', length: 'Outcome 3', text: ['Every activity is designed to be achievable. People learn best when they are having fun, so we keep the atmosphere upbeat and humorous, within a structure that is discussed and agreed with the young people themselves.'] },
      { name: 'Make a positive contribution', length: 'Outcome 4', text: ['Every participant’s effort is recognised and celebrated. Wherever possible, young people take part in decisions and help plan and organise activities.'] },
      { name: 'Build a positive future', length: 'Outcome 5', text: ['Through review and reflection, young people learn to focus on a positive future and what it takes to get there — turning negative attitudes and behaviours into positive ones, and building skills that help at school and later at work.'] },
    ],
    closing: {
      title: 'Tracking progress',
      text: ['Through group reviews, one-to-one conversations and our own behavioural assessment tools, we follow each young person’s progress against the five outcomes during and after a program.'],
    },
    noun: 'program',
    servicesTitle: 'Every program includes',
    services: [
      'Structured adventure activities',
      'Healthy meals and routines',
      'Basic first-aid advice',
      'Group and one-to-one reviews',
      'Camping & equipment',
      'Transport arranged on request',
    ],
  },

  'soon-sakesar': {
    eyebrow: 'Family Holidays',
    intro: 'Three days of lakes, camping and team games in the Soon valley and on Sakesar, the highest peak of the Salt Range.',
    hero: 'prog-soon.jpg',
    facts: [
      { value: '3 days', label: 'Duration' },
      { value: '3 hours', label: 'From Islamabad' },
      { value: '1,527 m', label: 'Sakesar' },
      { value: 'Salt Range, Punjab', label: 'Where' },
    ],
    overviewTitle: 'A hidden valley in the Punjab',
    overview: [
      'Beyond the north, one of Pakistan’s loveliest valleys is Wadi-e-Soon, in the Salt Range north-west of Khushab. The valley runs some 56 km from Padhrar village to Sakesar, the highest peak of the Salt Range. It is not as cold as the valleys up north, but it has beautiful lakes, waterfalls, forest and natural pools, along with ancient sites and fertile farms.',
      'Sabhral, Khoora, Nowshera, Kufri, Anga, Ugali, Uchali and Bagh Shams-ud-Din are its main towns, and Kanhatti Garden, Sodhi Garden, Da’ep and Sakesar are favourite places to visit. At 1,527 m, Sakesar was once the summer headquarters for the deputy commissioners of Attock, Mianwali and Sargodha, and it is the only mountain in this part of the Punjab to receive snow in winter.',
    ],
    sections: [
      { title: 'Places of interest', text: ['Uchali Lake, Jalhar Lake and Amb Fort.'] },
    ],
    itinerary: [
      { day: 'Day 1', title: 'Islamabad to Uchali Lake & Sakesar', text: 'A three-hour drive to the Soon valley and Uchali Lake. After lunch, visit Sakesar peak, then return to camp for dinner and the night.' },
      { day: 'Day 2', title: 'Boating & team building', text: 'Boating and survival team-building activities, with lunch at camp. A scavenger hunt in the afternoon and a moonlight treasure hunt after dinner.' },
      { day: 'Day 3', title: 'Return to Islamabad', text: 'After breakfast, drive back to Islamabad.' },
    ],
    noun: 'trip',
    servicesTitle: 'Services on this trip',
    services: [
      'Transport from Islamabad',
      'Camping, tents & meals',
      'Boating',
      'Team-building activities',
      'Scavenger & treasure hunts',
    ],
  },

  'white-water-rafting': {
    eyebrow: 'Family Holidays',
    intro: 'Bump and glide down Pakistan’s rivers in eight-person rafts, each guided by an experienced Himalayan Holidays instructor.',
    hero: 'prog-rafting.jpg',
    facts: [
      { value: 'Half day', label: 'Typical trip' },
      { value: 'Up to 8', label: 'Per raft' },
      { value: 'Family to grade 5', label: 'Rivers' },
      { value: 'From 12 years', label: 'Minimum age' },
    ],
    overviewTitle: 'The most social adrenaline sport',
    overview: [
      'White water rafting is the most popular and most social of adrenaline sports — and for our crew it is a way of life. All year round you will find us making the most of the ever-changing rapids and exhilarating stretches of white water in the north.',
      'Rafts are large inflatable craft built to carry up to eight people down rivers of varying difficulty. Each boat is guided by one of our instructors, who knows the river and its obstacles. You work together as a team to bump and glide along the river’s natural course, through the wild rapids Pakistan’s rivers are famous for.',
      'Our guides’ experience lets us offer different trips depending on river levels and conditions through the year — from gentle family floats to technical grade 5 runs.',
    ],
    formatsTitle: 'Rivers we paddle',
    formats: [
      { name: 'River Kunhar, Kaghan', length: 'Year round', text: ['Minimum age 12.'] },
      { name: 'Gilgit River', length: '20 March – 10 May', text: ['Try an evening trip on the Gilgit River, followed by a barbecue with the Himalayan Holidays crew.'] },
      { name: 'River Swat', length: 'October – March', text: ['Depending on river levels. Minimum age 18.'] },
      { name: 'Neelum & Jhelum rivers', length: 'October – March', text: ['Depending on river levels. Minimum age 18.'] },
    ],
    closing: {
      title: 'Part of a multi-activity day',
      text: ['Rafting makes a fantastic half-day activity and fits perfectly into a multi-activity day. We use our own rafts and equipment.'],
    },
    noun: 'trip',
    servicesTitle: 'Every trip includes',
    services: [
      'Experienced river guide in every raft',
      'Rafts & paddling equipment',
      'Safety gear',
      'Trips matched to river conditions',
      'Transport arranged on request',
    ],
  },

  'khewra-salt-mines': {
    eyebrow: 'Day Trip',
    intro: 'A day out from Islamabad to one of the world’s oldest salt mines, with a visit to the ancient Katas Raj temples on the way back.',
    hero: 'prog-khewra.jpg',
    facts: [
      { value: '1 day', label: 'Duration' },
      { value: '160 km', label: 'From Islamabad' },
      { value: '3 hours', label: 'Each way' },
      { value: 'Jhelum district', label: 'Where' },
    ],
    overviewTitle: 'Salt since Alexander',
    overview: [
      'Geologists date the rock salt at Khewra to around 600 million years ago, in the Precambrian. Legend has it the salt was discovered around 326 BC, when Alexander the Great’s army rested here after the battle with Raja Porus and his horses were seen licking the rocks. Ever since, people have collected salt from the seams exposed on the hillside.',
      'The chiefs of the Janjua tribe are said to have begun organised mining in the 13th century. The Mughals later took the mine over and worked it until the Punjab came under the Sikhs, under whose rule it became known as the Khewra Salt Mine. In 1872 the British mining engineer Dr H. Warth laid out the main tunnel at ground level, proposing that only half the salt be dug out and the rest left as pillars — the same “room and pillar” method is still used today. A railway line, opened in 1883, carried Khewra salt across India.',
      'The mine has 19 levels — seven above ground and twelve below — and its tunnels run for more than 40 km in total, 730 metres deep into the mountain.',
    ],
    itinerary: [
      { day: 'Morning', title: 'Islamabad to Khewra', text: 'An early drive down the motorway, turning off at Kallar Kahar towards Jalabi Chowk, with a stop at the Hindu temple of Malot if time permits. Continue via Choa Saidan Shah to Khewra, where we buy tickets and tour the mine.' },
      { day: 'Midday', title: 'Katas Raj temples', text: 'Drive back to Choa Saidan Shah to visit Katas Raj, in the Salt Range south of Chakwal and mentioned in the Mahabharata. Legend says Shiva wept so much at the death of his wife Sati that his tears formed two holy ponds — one at Pushkar in Ajmer, and one here at Katas.' },
      { day: 'Afternoon', title: 'Return to Islamabad', text: 'A short stop at Kallar Kahar, then on to Islamabad, arriving in the afternoon.' },
    ],
    noun: 'trip',
    servicesTitle: 'Services on this trip',
    services: [
      'Transport from Islamabad',
      'Guided visit to the salt mine',
      'Katas Raj temples',
      'Malot temple, time permitting',
    ],
  },

  'cholistan-camel-safari': {
    eyebrow: 'Family Holidays',
    intro: 'Five days of desert and history — camel rides among Cholistan’s nomad camps, nights in tents below Derawar Fort, and the shrines of Uch and Multan.',
    hero: 'dest-cholistan.jpg',
    facts: [
      { value: '5 days', label: 'Duration' },
      { value: 'Bahawalpur – Multan', label: 'Route' },
      { value: 'Camel & tents', label: 'Style' },
    ],
    overviewTitle: 'Adventure and culture in the desert',
    overview: [
      'This trip combines adventure and culture: some of the most important historic cities of Pakistan, along with the remote villages and nomad camps of the Cholistan desert, which stretches across the border into the Thar.',
      'In Cholistan you share the life of the nomads as you travel by camel around Derawar Fort, built in the 9th century by a prince of Jaisalmer on the edge of the desert. Nights are spent in comfortable Mughal-style tents under the open desert sky, with dinner accompanied by local music and dance.',
      'From Derawar we drive out of the desert to Uch Sharif, a centre of Islamic learning in the 13th century and resting place of many scholars and saints, whose tombs are decorated with blue glazed tiles in a Central Asian style. Then on to Multan, a city every invader from Alexander to the Mughals and the British fought to control, with its colourful bazaars and the octagonal tombs of Bahauddin Zakariya and Shah Rukn-e-Alam.',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Bahawalpur', text: 'Morning flight to Bahawalpur. In the afternoon, visit the Bahawalpur Museum, colourful bazaars and old colonial buildings. Overnight in Bahawalpur.' },
      { day: 'Day 2', title: 'Derawar', text: 'Drive to Derawar village. In the afternoon, visit the mosque and the beautifully decorated royal graveyard inside Derawar Fort. Meals and overnight in tents.' },
      { day: 'Day 3', title: 'Camel ride', text: 'A full day by camel, visiting villages and nomad camps to see desert life up close. Meals and overnight in tents.' },
      { day: 'Day 4', title: 'Uch Sharif & Multan', text: 'Drive to Uch Sharif to visit the tombs of Bibi Jawindi and Jalaluddin Surkh Bukhari, then continue to Multan. Dinner and overnight at a hotel.' },
      { day: 'Day 5', title: 'Multan & home', text: 'Morning sightseeing and shopping in Multan, then an afternoon flight home.' },
    ],
    noun: 'safari',
    servicesTitle: 'Services on this safari',
    services: [
      'Flight & hotel bookings',
      'Camels and camel handlers',
      'Desert tents & meals',
      'Local music & dance evening',
      'Sightseeing in Bahawalpur, Uch & Multan',
      'Transport throughout',
    ],
  },

  'indus-boat-safari': {
    eyebrow: 'Family Holidays',
    intro: 'Float down the mighty Indus on wooden boats for two and a half days — past nomad settlements and mustard fields, watching for the blind Indus dolphin.',
    hero: 'prog-indus.jpg',
    facts: [
      { value: '5 days', label: 'Duration' },
      { value: 'Multan – Taunsa', label: 'Start' },
      { value: 'Winter', label: 'Best for birds' },
    ],
    overviewTitle: 'Down the mighty Indus',
    overview: [
      'This unique boat trip on the Indus starts from Multan, an ancient city that was a gateway for invaders to the subcontinent. Visit the octagonal tombs of Bahauddin Zakariya and Shah Rukn-e-Alam and explore the colourful bazaars, before heading to Taunsa Barrage on the banks of the Indus, where the boat safari begins.',
      'For two and a half days you float downriver on local wooden boats through an enchanting rural landscape, stopping at nomad settlements and villages, watching for the rare blind Indus dolphin and the great numbers of water birds that winter here. Enjoy unforgettable sunsets and sleep in comfortable Mughal-style tents, while your cook prepares delicious meals every day.',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Multan to Taunsa', text: 'Morning flight to Multan, then drive through the countryside to Taunsa Barrage to start the boat safari. Meals and overnight in tents.' },
      { day: 'Day 2', title: 'Khusa Gharbi', text: 'The first day on the river, past green fields, nomad settlements and traditional village houses. Meals and overnight in tents.' },
      { day: 'Day 3', title: 'Khar Gharbi', text: 'Continue downriver, with a chance to see the blind dolphins. Meals and overnight in tents.' },
      { day: 'Day 4', title: 'Ghazi Ghat to Multan', text: 'A half day on the river through lush mustard fields. After lunch, drive to Multan via Uch Sharif and the shrines of Bibi Jawindi and Jalaluddin Surkh Bukhari. Dinner and overnight at a hotel.' },
      { day: 'Day 5', title: 'Multan & home', text: 'Visit the tombs of Bahauddin Zakariya and Shah Rukn-e-Alam and shop in the bazaars for Multan’s famous blue glazed pottery, then an afternoon flight home.' },
    ],
    noun: 'safari',
    servicesTitle: 'Services on this safari',
    services: [
      'Flight & hotel bookings',
      'Local wooden boats & crew',
      'Riverside tents',
      'Cook & all meals on the river',
      'Sightseeing in Multan & Uch',
      'Transport throughout',
    ],
  },

  'environmental-education': {
    eyebrow: 'Outdoor Education',
    intro: 'Learning about Pakistan’s forests and wildlife — and how to stay safe when fire threatens, on the road or on foot.',
    hero: 'hh-005.jpg',
    facts: [
      { value: 'Schools & families', label: 'For' },
      { value: 'Forests & wildlife', label: 'Focus' },
    ],
    overviewTitle: 'Why our forests matter',
    overview: [
      'Only about 2.5% of Pakistan — some 1.9 million hectares — is forested, and that cover has been shrinking fast. Between 1990 and 2005 the country lost nearly a quarter of its forest, around 625,000 hectares, with the rate of loss rising after 2000.',
      'Pakistan is home to around 1,000 known species of amphibians, birds, mammals and reptiles, a number of them found nowhere else and many threatened, and to nearly 5,000 species of plants. Only a small share of the country is formally protected. Understanding this is the first step towards protecting it.',
    ],
    sections: [
      {
        title: 'If you meet a fire while driving',
        text: [
          'A fire burning only the undergrowth, with little smoke, should not put you in danger. If there is a lot of smoke, slow down and watch for people, vehicles and livestock on the road; turn on your headlights and hazard lights, and close the windows and outside vents. If you cannot see clearly, pull over, stop, keep your lights on and wait for the smoke to clear.',
          'If you are trapped by a fierce fire, stay in the car. Park in an area with little or no vegetation, facing the oncoming fire, and turn off the engine. Close the doors, windows and vents, lie on the floor and cover yourself with woollen or cotton blankets. Do not get out or open the windows until the fire front has passed. Always follow the directions of the police and firefighters.',
        ],
      },
    ],
    closing: {
      title: 'If you meet a fire on foot',
      text: [
        'Don’t panic. Move to clear or already burnt ground, and don’t try to run uphill. Stay low and shelter behind a log, rocky outcrop or embankment to protect yourself from the heat. If your clothes catch fire, don’t run — stop, drop, cover your face and roll over and over to put out the flames.',
      ],
    },
    noun: 'program',
    servicesTitle: 'The program covers',
    services: [
      'Pakistan’s forests and wildlife',
      'Conservation and protected areas',
      'Fire safety on the road',
      'Fire safety on foot',
      'Outdoor sessions at camp',
    ],
  },

  'gilgit-baltistan-naran-tour': {
    eyebrow: 'Family Holidays',
    intro: 'Fifteen days along the Karakoram Highway — Hunza, the Khunjerab Pass, Skardu, Deosai — returning over the Babusar Pass through the Kaghan valley.',
    hero: 'dest-gilgit-valley.jpg',
    facts: [
      { value: '15 days', label: 'Duration' },
      { value: 'By road', label: 'Travel' },
      { value: '4,734 m', label: 'Khunjerab Pass' },
      { value: 'Hunza · Skardu', label: 'Highlights' },
    ],
    overviewTitle: 'The grand tour of the north',
    overview: [
      'This road journey takes in the best of Gilgit-Baltistan: the Indus gorge and the rock carvings of Chilas, the meeting point of the Karakoram, Himalaya and Hindukush, the forts and terraced fields of Hunza, the Sino-Pakistan border at Khunjerab, and Baltistan — “Little Tibet” — with its lakes, valleys and the high Deosai plains. The return crosses the Babusar Pass into the Kaghan valley.',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Islamabad to Chilas', text: 'Drive via Abbottabad, Mansehra and Besham, then follow the Indus upstream with a photo stop at the Shatial rocks and their ancient graffiti. Overnight in Chilas.' },
      { day: 'Day 2', title: 'Chilas to Karimabad, Hunza', text: 'Rock carvings at Chilas and the Nanga Parbat viewpoint, then the point where the Karakoram, Himalaya and Hindukush meet, near the confluence of the Indus and Gilgit rivers. Bypassing Gilgit, continue up the KKH through Hunza and Nagar, with a stop at the Rakaposhi viewpoint, to Karimabad.' },
      { day: 'Day 3', title: 'Karimabad', text: 'Surrounded by Ultar, Hunza Dome, Bubli Mutin, Spantik and Diran, with Rakaposhi (7,788 m) dominating the panorama. Visit Baltit and Altit forts; the rest of the day is free to wander the villages and terraced fields.' },
      { day: 'Day 4', title: 'Karimabad to Gulmit', text: 'View Bubli Mutin from Ganish and the ancient rock inscriptions near the village, then on to Gulmit, the former winter resort of the rulers of Hunza.' },
      { day: 'Day 5', title: 'Khunjerab Pass', text: 'A day trip through Passu and Sost to the Chinese border at Khunjerab — at 4,734 m, the highest point on the KKH and one of the highest trade routes in the world. Return to Gulmit.' },
      { day: 'Day 6', title: 'Gulmit to Gilgit', text: 'Back to Gilgit, with free time to explore the bazaar and walk along the Gilgit River.' },
      { day: 'Day 7', title: 'Gilgit to Skardu', text: 'Drive to Skardu (2,438 m), capital of Baltistan, set against the great peaks of the Karakoram.' },
      { day: 'Day 8', title: 'Shangrila', text: 'A free day at Shangrila resort.' },
      { day: 'Day 9', title: 'Shigar & Sadpara Lake', text: 'Shigar valley, gateway to K-2 and the Gasherbrums, with its 400-year-old wooden mosque and fort, then Sadpara Lake. Overnight in Skardu.' },
      { day: 'Day 10', title: 'Khaplu valley', text: 'The scenic Shyok valley, 103 km from Skardu, home to Masherbrum, Saltoro, Sia Kangri, K-6 and K-7. Overnight in Skardu.' },
      { day: 'Day 11', title: 'Deosai plains', text: 'A day trip to Deosai, the “Land of Giants” — at around 4,100 m one of the highest plateaus in the world, snowbound from November to May and carpeted with flowers and butterflies in spring.' },
      { day: 'Day 12', title: 'Skardu', text: 'A free day to rest before the long drive.' },
      { day: 'Day 13', title: 'Skardu to Chilas', text: 'About nine hours via Astak Nala, Sassi and Jaglot, with lunch at Thalichi.' },
      { day: 'Day 14', title: 'Chilas to Naran', text: 'Over the 4,200 m Babusar Pass into the Kaghan valley — about twelve hours.' },
      { day: 'Day 15', title: 'Naran to Islamabad', text: 'An early start via Balakot, Mansehra and Abbottabad, arriving in Islamabad in the evening.' },
    ],
    noun: 'tour',
    servicesTitle: 'Services on this tour',
    services: [
      'Hotel bookings throughout',
      'Transport for the whole route',
      'Local guide',
      'Jeep excursions to Deosai & Khunjerab',
      'Sightseeing at Baltit & Altit forts',
    ],
    gallery: [KHUNJERAB[0], KHUNJERAB[2], ATTABAD[0], SAIFUL_MULUK[0], SAIFUL_MULUK[1], SAIFUL_MULUK[2]],
  },

  'kaghan-naran-week': {
    eyebrow: 'Family Holidays',
    intro: 'A week in the Kaghan valley — Shogran’s “forest in the sky”, the fairy-tale Lake Saiful Muluk, Lulusar Lake and the meadows of Lalazar.',
    hero: 'dest-kaghan-valley.jpg',
    facts: [
      { value: '7 days', label: 'Duration' },
      { value: 'From Islamabad', label: 'Start' },
      { value: '3,200 m', label: 'Saiful Muluk' },
    ],
    overviewTitle: 'A paradise still unspoiled',
    overview: [
      'Kaghan is one of the most beautiful valleys in Pakistan — a pristine paradise of Himalayan peaks wrapped in cloud or snow and fairy-tale lakes you won’t want to leave. Alongside its scenery, it offers thrills for climbers and trekkers, and trout and mahseer for anglers (with a fishing licence).',
    ],
    formatsTitle: 'Along the valley',
    formats: [
      { name: 'Balakot', length: 'Gateway', text: ['Where the valley begins, at the foot of the mountains, with the Kunhar river beside you for the rest of the journey.'] },
      { name: 'Kawai & Shogran', length: '2,100 m', text: ['From Kawai a jeep track climbs to Shogran — “forest in the sky” — with views of Musa ka Musalla, Makra and Malika Parbat, the Queen of the Mountains.'] },
      { name: 'Naran', length: 'Mid-valley', text: ['The heart of the valley and a base for hiking, climbing and fishing, with mountains all around and the Kunhar flowing alongside.'] },
      { name: 'Lake Saiful Muluk', length: '3,200 m', text: ['A mirror-like lake above Naran, reached by jeep or on foot, where Malika Parbat looks down at her reflection, surrounded by towering peaks.'] },
    ],
    itinerary: [
      { day: 'Day 1', title: 'Islamabad to Shogran', text: 'Pick-up from your residence and a five-hour drive via Abbottabad, with a lunch stop, and Balakot. Overnight at a hotel in Shogran.' },
      { day: 'Day 2', title: 'Siri Paye', text: 'A relaxing day trip by jeep to the meadows of Siri Paye, with some hiking and lunch arranged by the guide.' },
      { day: 'Day 3', title: 'Shogran to Naran', text: 'A three-hour drive via Kawai, Jared and Kaghan. Overnight at a hotel in Naran.' },
      { day: 'Day 4', title: 'Lake Saiful Muluk', text: 'A full day at the lake by jeep, with lunch by the water and time to hike and walk.' },
      { day: 'Day 5', title: 'Lulusar Lake', text: 'A scenic drive via Battakundi, Jalkhad and Besal to Lulusar Lake, with packed lunches. Those with energy to spare can continue to the 4,200 m Babusar Pass.' },
      { day: 'Day 6', title: 'Lalazar', text: 'A morning trip to the meadows of Lalazar, and an afternoon in the bazaars.' },
      { day: 'Day 7', title: 'Naran to Islamabad', text: 'An early start via Balakot, Mansehra and Abbottabad, with lunch on the way, arriving in Islamabad in the afternoon.' },
    ],
    noun: 'tour',
    servicesTitle: 'Services on this tour',
    services: [
      'Pick-up from your residence',
      'Guide throughout',
      'Van transport & jeep excursions',
      'Hotels in Shogran & Naran',
      'Lunch on excursion days',
    ],
    gallery: SAIFUL_MULUK.slice(0, 3),
  },
};
