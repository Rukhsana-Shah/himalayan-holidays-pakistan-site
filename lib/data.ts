// Site content. Pages and components read from here — edit copy in one place.

import { asset } from './basePath';
import type { RegionKey } from './destinations';
import type { TripPhoto } from './tripPhotos';
import { TREK_DETAILS } from './programs/treks';
import { FAMILY_DETAILS } from './programs/family';
import { SPECIAL_DETAILS } from './programs/special';
import { EXPEDITION_DETAILS } from './programs/expeditions';
import { TOUR_DETAILS } from './programs/tours';

export const LIVE_SITE = 'https://www.himalayanholidays.com.pk/';

export const CONTACT = {
  address: ['04 Hassan Plaza, Saidpur Market, Sector G-7/1', 'Zero Point, Islamabad 44000, Pakistan'],
  phone: { label: '+92-51-2202886', tel: '+92512202886' },
  mobile: { label: '+92-300-8509816', tel: '+923008509816' },
  email: 'najeeb@himalayanholidays.com.pk',
  altEmail: 'najeekhan@gmail.com',
};

// Founder, About Pakistan, Services, Compare and FAQ are linked from the footer and the travel guide
export const NAV: { href: string; label: string }[] = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/tours', label: 'Tours' },
  { href: '/expeditions', label: 'Expeditions' },
  { href: '/programs', label: 'Programs' },
  { href: '/travel-guide', label: 'Travel Guide' },
  { href: '/why-us', label: 'Why Us' },
  { href: '/contact', label: 'Contact' },
];

/** The main call to action, pinned in the header on every page */
export const PLAN_TRIP = { href: '/plan-your-trip', label: 'Plan Your Trip' };

/* ------------------------------------------------------------------ Regions */

export type Region = { key: RegionKey; name: string; tagline: string; image: string; /** Shown on the destinations index */ intro: string };

// Each region's destinations live in lib/destinations.ts
export const REGIONS: Region[] = [
  {
    key: 'northern', name: 'Northern Areas', tagline: 'Karakoram, Himalaya & Hindukush', image: 'dest-hunza-valley.jpg',
    intro: 'Where three of the world’s great ranges meet — home to K-2, Nanga Parbat and more peaks over 7,000 m than anywhere else. Fertile valleys, ancient forts and the Karakoram Highway make it Pakistan’s trekking and mountaineering heartland. Best from April to October.',
  },
  {
    key: 'nwfp', name: 'NWFP', tagline: 'Valleys, passes & the Kalash', image: 'dest-chitral-kalash.jpg',
    intro: 'The frontier province of Khyber Pakhtunkhwa — from the old bazaars of Peshawar and the historic Khyber Pass to the green valleys of Swat and the Kalash people of Chitral, beneath the peaks of the Hindukush.',
  },
  {
    key: 'punjab', name: 'Punjab', tagline: 'Historic cities & the Cholistan desert', image: 'dest-lahore.jpg',
    intro: 'The land of five rivers and Pakistan’s cultural heart — Mughal Lahore, the Sufi shrines of Multan, the palaces of Bahawalpur and the forts of the Cholistan desert, along with busy craft and industrial cities. Best from October to March.',
  },
  {
    key: 'sindh', name: 'Sindh', tagline: 'The Indus civilization & the Thar', image: 'dest-moenjodaro.jpg',
    intro: 'The lower Indus valley, cradle of one of the world’s first urban civilizations at Moenjodaro — with the port city of Karachi, the barrages and shrines of Sukkur and Rohri, and the colourful villages of the Thar desert. Visit in the cooler months, November to February.',
  },
  {
    key: 'baluchistan', name: 'Baluchistan', tagline: 'Mountain passes & the Makran coast', image: 'dest-makran-coast.jpg',
    intro: 'Pakistan’s largest and least visited province — a land of high plateaus, juniper forests and historic passes, from Quetta and Ziarat to 9,000-year-old Mehrgarh and the wild beaches of the Makran coast.',
  },
];

export const findRegion = (key: RegionKey) => REGIONS.find(r => r.key === key)!;

/* ----------------------------------------------------------------- Programs */

export type ProgramCategory = 'tour' | 'trek' | 'expedition' | 'family' | 'special' | 'logistics';

export const PROGRAM_CATEGORIES: Record<ProgramCategory, string> = {
  tour: 'Tours',
  trek: 'Trekking',
  expedition: 'Mountaineering Expeditions',
  family: 'Family Holidays',
  special: 'Special Interest',
  logistics: 'Trip Organization',
};

export type Program = {
  name: string;
  category: ProgramCategory;
  /** Card background photo, in public/images/himalayan */
  image: string;
  /** Local detail page under /programs/[slug] (see PROGRAM_DETAILS) */
  slug?: string;
  /** Page name on the old live site — linked to until a slug exists, then redirected to /programs/<slug> */
  livePage?: string;
  meta?: string;
};

export const PROGRAMS: Program[] = [
  { name: 'K-2 Base Camp Trek', image: 'prog-k2.jpg', category: 'trek', slug: 'k2-base-camp', meta: '22 days · Strenuous' },
  { name: 'Leadership Wilderness Expeditions', image: 'hh-040.jpg', category: 'trek', slug: 'leadership-wilderness-expeditions', livePage: 'LeadershipWildernessExpeditions.html', meta: '1 – 7 days · Schools & youth' },
  { name: 'Karakoram Highway', image: 'dest-karakoram-highway.jpg', category: 'trek', slug: 'karakoram-highway', livePage: 'KarakoramHighway.html' },
  { name: 'Circling The Nangaparbat', image: 'prog-nanga.jpg', category: 'trek', slug: 'circling-nanga-parbat', livePage: 'CirclingNangaparbat.html' },
  { name: 'Deosai & Fairy Meadows', image: 'prog-fairy.jpg', category: 'trek', slug: 'deosai-fairy-meadows', livePage: 'deosai_fairymeadows.html' },
  { name: 'Thale La & Mashabrum Trek', image: 'prog-masherbrum.jpg', category: 'trek', slug: 'thalle-la-masherbrum', livePage: 'ThaleLahAndMashabrumTrek.html' },
  { name: 'Rakaposhi Hunza Base Camp', image: 'prog-rakaposhi.jpg', category: 'trek', slug: 'rakaposhi-base-camp', livePage: 'RakaposhiHunzaBaseCamp.html' },
  { name: 'Upper Hunza Trek', image: 'prog-upperhunza.jpg', category: 'trek', slug: 'upper-hunza', livePage: 'UpperHunzaTrek.html' },
  { name: 'Shimshal, Chapchingol Pass Trek & Sonia Peak', image: 'prog-shimshal.jpg', category: 'trek', slug: 'shimshal-chapchingol-pass', livePage: 'ShimshalChapchingolPassTrekAndSoniaPeak.html' },
  { name: 'Nanga Parbat Rupal Face Trek', image: 'prog-rupal.jpg', category: 'trek', slug: 'nanga-parbat-rupal-face', livePage: 'NangaParbatRupalFaceTrek.html' },
  { name: 'The Ancient Wakhan Corridor', image: 'prog-wakhan.jpg', category: 'trek', slug: 'wakhan-corridor', livePage: 'ancient_wakhan_corridor.html' },
  { name: 'Pony Trek on the Gujar Trails', image: 'prog-gujar.jpg', category: 'trek', slug: 'gujar-trails-pony-trek', livePage: 'ponytrek_gujar_trail.html' },
  { name: 'K-2 Base Camp & Gondogoro La Trek', image: 'hh-glacier-break.jpg', category: 'trek', slug: 'k2-gondogoro-la', meta: '21 days · Strenuous' },
  { name: 'Snow Lake & Hispar La Trek', image: 'hh-glacier-moraine.jpg', category: 'trek', slug: 'snow-lake-hispar-la', meta: '22 days · Strenuous' },
  { name: 'Fairy Meadows & Nanga Parbat Base Camp', image: 'hh-fairy-meadows-lake.jpg', category: 'trek', slug: 'fairy-meadows-base-camp', meta: '9 days · Easy – moderate' },
  { name: 'Rash Lake Trek', image: 'hh-trek-ice-wall.jpg', category: 'trek', slug: 'rash-lake', meta: '14 days · Moderate' },
  { name: 'Patundas Meadows Trek', image: 'hh-trek-hunza-group.jpg', category: 'trek', slug: 'patundas-meadows', meta: '12 days · Moderate' },
  { name: 'Nangma Valley Trek', image: 'hh-glacial-river.jpg', category: 'trek', slug: 'nangma-valley', meta: '12 days · Easy – moderate' },
  { name: 'Tirich Mir Base Camp Trek', image: 'hh-high-valley-trail.jpg', category: 'trek', slug: 'tirich-mir-base-camp', meta: '16 days · Moderate – strenuous' },

  { name: 'K-2 Expedition', image: 'hh-range-first-light.jpg', category: 'expedition', slug: 'k2-expedition', meta: '8,611 m · c. 60 days' },
  { name: 'Broad Peak Expedition', image: 'hh-moraine-valley.jpg', category: 'expedition', slug: 'broad-peak-expedition', meta: '8,051 m · c. 45 days' },
  { name: 'Gasherbrum I & II Expedition', image: 'hh-high-camp-dawn.jpg', category: 'expedition', slug: 'gasherbrum-expedition', meta: '8,080 m & 8,035 m · 45 – 55 days' },
  { name: 'Nanga Parbat Expedition', image: 'hh-peaks-dawn.jpg', category: 'expedition', slug: 'nanga-parbat-expedition', meta: '8,126 m · c. 45 days' },
  { name: 'Spantik Expedition', image: 'hh-glaciated-ridge.jpg', category: 'expedition', slug: 'spantik-expedition', meta: '7,027 m · c. 30 days' },
  { name: 'Laila Peak Expedition', image: 'hh-trek-snow-group.jpg', category: 'expedition', slug: 'laila-peak-expedition', meta: '6,096 m · c. 23 days' },
  { name: 'Pastore Peak & K-2 Base Camp', image: 'hh-boulder-valley.jpg', category: 'expedition', slug: 'pastore-peak-expedition', meta: '6,209 m · c. 24 days' },
  { name: 'Trango Towers Big-Wall Expedition', image: 'hh-mountain-valley.jpg', category: 'expedition', slug: 'trango-towers-expedition', meta: '6,286 m · 35 – 45 days' },

  { name: 'Hunza Blossom & Autumn Colours Tour', image: 'hh-green-valley.jpg', category: 'tour', slug: 'hunza-blossom-autumn', meta: '10 days · April & late October' },
  { name: 'Skardu & Baltistan Tour', image: 'hh-cold-desert-jeep.jpg', category: 'tour', slug: 'skardu-baltistan', meta: '10 days · Easy' },
  { name: 'Northern Pakistan Grand Tour', image: 'hh-river-town.jpg', category: 'tour', slug: 'northern-pakistan-grand-tour', meta: '17 days · Chitral to Skardu' },
  { name: 'Kalash Valleys Festival Tour', image: 'hh-pine-valley-trail.jpg', category: 'tour', slug: 'kalash-festivals', meta: '9 days · May, August, December' },
  { name: 'Shandur Polo Festival', image: 'hh-meadow-camp.jpg', category: 'tour', slug: 'shandur-polo-festival', meta: '10 days · Early July' },
  { name: 'Gandhara Buddhist Trail', image: 'hh-rock-carvings.jpg', category: 'tour', slug: 'gandhara-buddhist-trail', meta: '10 days · Taxila to Chilas' },
  { name: 'Sikh Heritage Tour', image: 'dest-lahore.jpg', category: 'tour', slug: 'sikh-heritage-tour', meta: '7 days · Year round' },
  { name: 'Southern Pakistan Heritage Tour', image: 'dest-moenjodaro.jpg', category: 'tour', slug: 'southern-pakistan-heritage', meta: '13 days · Lahore to Karachi' },

  { name: 'Children Outdoor Education', image: 'hh-004.jpg', category: 'family', slug: 'children-outdoor-education', livePage: 'ChildrenOutdoorEducation.html' },
  { name: 'Bushfire Awareness', image: 'hh-022.jpg', category: 'family', slug: 'bushfire-awareness', livePage: 'BushfireAwareness.html' },
  { name: 'School Holidays', image: 'hh-007.jpg', category: 'family', slug: 'school-holidays', livePage: 'SchoolHolidays.html' },
  { name: 'Soon and Sakesar', image: 'prog-soon.jpg', category: 'family', slug: 'soon-sakesar', livePage: 'SoonAndSakesar.html' },
  { name: 'White Water Rafting', image: 'prog-rafting.jpg', category: 'family', slug: 'white-water-rafting', livePage: 'WhiteWaterRafting.html' },
  { name: 'Day Trip to Khewra Salt Mines', image: 'prog-khewra.jpg', category: 'family', slug: 'khewra-salt-mines', livePage: 'KhewraSaltMines.html' },
  { name: 'Cholistan Desert Camel Safari', image: 'dest-cholistan.jpg', category: 'family', slug: 'cholistan-camel-safari', livePage: 'CholistanDesertCamelSafari.html' },
  { name: 'Indus River Boat Safari', image: 'prog-indus.jpg', category: 'family', slug: 'indus-boat-safari', livePage: 'IndusRiverBoatSafari.html' },
  { name: 'Environmental Education', image: 'hh-005.jpg', category: 'family', slug: 'environmental-education', livePage: 'EnvironmentalEducation.html' },
  { name: 'Gilgit Baltistan Naran Tour', image: 'dest-gilgit-valley.jpg', category: 'family', slug: 'gilgit-baltistan-naran-tour', livePage: 'GilgitBaltistanNaranTour.html' },
  { name: 'Kaghan-Naran Valley One Week Tour', image: 'dest-kaghan-valley.jpg', category: 'family', slug: 'kaghan-naran-week', livePage: 'KaghanNaranValleyOneWeekTour.html' },

  { name: 'Indus Harappa Civilization', image: 'prog-harappa.jpg', category: 'special', slug: 'harappa', livePage: 'Indus_Harrapa_Civilization.html' },
  { name: 'Bhir Mound Taxila', image: 'prog-bhir.jpg', category: 'special', slug: 'bhir-mound-taxila', livePage: 'Bhir_Mound_Taxila.html' },
  { name: '11-Day Wildlife Watching Expedition', image: 'wild-ibex-snow-slope.jpg', category: 'special', slug: 'wildlife-watching-expedition', meta: '11 days · December' },
  { name: 'Snow Leopard Photo Safari', image: 'prog-leopard.jpg', category: 'special', slug: 'snow-leopard-photo-safari', livePage: 'snowleopardphotosafari.html' },
  { name: 'Endangered Species', image: 'hh-markhor.jpg', category: 'special', slug: 'endangered-species', livePage: 'EndangeredSpecies.html' },
  { name: 'Wildlife Photo Hunting', image: 'prog-bear.jpg', category: 'special', slug: 'wildlife-photography', livePage: 'WildlifePhotoHunting.html' },
  { name: 'Karakoram Highway by Bike', image: 'prog-mtb.jpg', category: 'special', slug: 'karakoram-highway-cycling', meta: '13 days · Support jeep' },
  { name: 'Bird Watching', image: 'prog-birds.jpg', category: 'special' },
  { name: 'Winter Ski Tours', image: 'prog-ski.jpg', category: 'special' },

  { name: 'Trip Organization', image: 'hh-003.jpg', category: 'logistics', slug: 'trip-organization', livePage: 'trip.html' },
  { name: 'Corporate VIP Airport Meet & Greet — Islamabad', image: 'prog-airport.jpg', category: 'logistics', slug: 'vip-airport-meet-greet', livePage: 'CorporateVIPAirportService.html' },
  { name: 'Logistical Services for Expeditions', image: 'prog-baltoro.jpg', category: 'logistics', slug: 'expedition-logistics', livePage: 'LogisticalServicesforExpeditions.html' },
];

export const enquiryHref = (program: string) => `/contact?program=${encodeURIComponent(program)}`;

/** Where a program card links: local page, live-site page, or the enquiry form. */
export function programHref(p: Program): { href: string; external: boolean; cta: string } {
  if (p.slug && PROGRAM_DETAILS[p.slug]) return { href: `/programs/${p.slug}`, external: false, cta: 'View program' };
  if (p.livePage) return { href: LIVE_SITE + p.livePage, external: true, cta: 'View program' };
  return { href: enquiryHref(p.name), external: false, cta: 'Enquire' };
}

export type ProgramDetail = {
  eyebrow: string;
  intro: string;
  hero: string;
  facts: { value: string; label: string }[];
  overviewTitle: string;
  overview: string[];
  /** Highlighted notice above the overview, e.g. a change to flights, with an optional link */
  notice?: { title: string; text: string; link?: { href: string; label: string } };
  /** Extra prose sections after the overview */
  sections?: { title: string; text: string[] }[];
  /** Heading for `formats` (default "Course formats") */
  formatsTitle?: string;
  /** Course formats, tour options or activities, shown as cards */
  formats?: { name: string; length: string; text: string[] }[];
  itinerary?: { day: string; title: string; text: string }[];
  /** Closing section, e.g. safety, with an optional pull quote */
  closing?: { title: string; text: string[]; quote?: string };
  /** Our own photos from this trip, shown as "From our trips" */
  gallery?: TripPhoto[];
  /** What the program is called in the sidebar — "trek", "program"… */
  noun: string;
  servicesTitle: string;
  services: string[];
};

export const PROGRAM_DETAILS: Record<string, ProgramDetail> = {
  'k2-base-camp': {
    eyebrow: 'Trekking',
    intro: 'Through the Karakoram range to the foot of K-2 — across the most heavily glaciated region of the world outside the polar regions.',
    hero: 'hh-hero-glacier-camp.jpg',
    facts: [
      { value: '22 days', label: 'Duration' },
      { value: 'Strenuous', label: 'Grade' },
      { value: '3,000 – 5,200 m', label: 'Altitude range' },
      { value: 'May – September', label: 'Best season' },
    ],
    overviewTitle: 'The Baltoro to Concordia',
    overview: ['This expedition crosses the Karakoram to K-2 Base Camp, traversing more than 55 km of the Baltoro glacier. Along the way the trail passes some of the most dramatic mountain scenery on earth — Trango Tower, Gasherbrum IV, Broad Peak — before reaching Concordia, where four of the world’s fourteen 8,000 m peaks come into view.'],
    itinerary: [
      { day: 'Days 1 – 2', title: 'Islamabad & flight to Skardu', text: 'Arrive in Islamabad, rest and acclimatize, then take the spectacular flight along the Indus to Skardu.' },
      { day: 'Days 3 – 4', title: 'Jeep to Askoli, trek to Korofon', text: 'Four-wheel-drive jeep to Askoli, the last village, followed by the first day of trekking to Korofon.' },
      { day: 'Days 5 – 7', title: 'Jullah & Payu', text: 'Trek through Jullah to Payu, with a rest day while porters prepare their provisions for the glacier.' },
      { day: 'Days 8 – 11', title: 'The Baltoro Glacier', text: 'Several days on the Baltoro with views of Trango Tower, Gasherbrum IV and Broad Peak.' },
      { day: 'Day 12', title: 'Rest day at Concordia', text: 'The great junction of glaciers, with a gorgeous view of K-2, Broad Peak, Gasherbrum and Baltoro Kangri.' },
      { day: 'Day 13', title: 'K-2 Base Camp', text: 'An early start for K-2 Base Camp and a visit to the Gilkey Memorial.' },
      { day: 'Days 14 – 18', title: 'Return trek', text: 'Retrace the route via Concordia and Urdukas back down to Askoli.' },
      { day: 'Days 19 – 21', title: 'Skardu & Islamabad', text: 'Jeep back to Skardu, fly to Islamabad and enjoy a day at leisure.' },
      { day: 'Day 22', title: 'Departure', text: 'Transfer to the airport for your onward flight.' },
    ],
    noun: 'trek',
    servicesTitle: 'Services on this trek',
    services: [
      'Meet & assist at Islamabad airport',
      'Hotel bookings in Islamabad & Skardu',
      'Jeep transport to and from Askoli',
      'Trekking permits',
      'Local guides, porters & camp crew',
      'Tents, kitchen & camping equipment',
      'Emergency evacuation arrangements',
    ],
  },
  'leadership-wilderness-expeditions': {
    eyebrow: 'Outdoor Education',
    intro: 'Day programs and five- to seven-day expeditions that take students into the mountains to build confidence, teamwork and leadership.',
    hero: 'hh-040.jpg',
    facts: [
      { value: '1 – 7 days', label: 'Duration' },
      { value: 'Schools & youth', label: 'For' },
      { value: 'Kaghan · Sharda · Fairy Meadows', label: 'Where' },
      { value: 'Spring & autumn', label: 'Season' },
    ],
    overviewTitle: 'A challenge for body, mind and spirit',
    overview: [
      'Our staff are dedicated to making each course as educational and successful as it can be. You do not have to be an athlete or highly trained to join — but you do have to be physically capable, active, and motivated to meet a physical and mental challenge.',
      'Our courses are demanding. It takes strength and fitness to paddle a boat for six or eight hours a day, carry a 20 kg pack for 8 km, climb a steep trail, scale a rock wall, or work your way over a rocky ridge and down into a deep valley — and that is exactly what you will be doing. If you are not already on a regular fitness program, now is the time to start. Every hour you put in will pay off in enjoyment, comfort and fun as your course progresses.',
    ],
    sections: [
      {
        title: 'What to expect',
        text: [
          'Try to avoid precise expectations about how you will perform. There are many kinds of strength, and strong muscles are only one of the things you will need. Others are a strong heart, a strong mind and a willing spirit. Bring them all.',
          'Count on being challenged in many ways — and be assured that your group will be made up of people very much like yourself. Each member brings something special, has accepted a personal challenge, and is setting out on a unique adventure.',
          'Self-confidence and self-discovery are not enough on their own as preparation for adult life. They need to be tempered with compassion and tolerance, a sense of humanity and concern for others — which is why every course places great emphasis on service to others.',
        ],
      },
    ],
    formats: [
      {
        name: 'Insight Day Programs',
        length: '1 day',
        text: [
          'Participants spend the day on problem-solving exercises, challenging themselves and each other on high ropes or a 12-metre climbing wall. As they tackle their fears they build self-confidence and a sense of trust and teamwork.',
          'Teams from schools work together to bring what they have learned back to their school community, through follow-up sessions, continued contact and community projects.',
        ],
      },
      {
        name: 'Peer Leadership Wilderness Expeditions',
        length: '5 or 7 days',
        text: [
          'Backpacking in the Kaghan Valley or Sharda, rafting on the Kunhar river, or trekking at Fairy Meadows. Offered to middle and high schools in the spring and autumn terms, these expeditions engage students with their peers in challenging environments to develop leadership and personal skills for everyday life at home and school.',
          'One or two educators from each participating school accompany their students on the course.',
        ],
      },
    ],
    closing: {
      title: 'Safety',
      text: [
        'Our commitment to delivering high-quality programs is equal to our commitment to safety. Instructors are trained in the outdoor activities and environments encountered on our courses, and most are certified as Wilderness First Responders, Emergency Medical Technicians or equivalent. Programs are reviewed by outdoor professionals to keep standards and practices current.',
        'Risk is a platform for meaningful growth, physical fitness and leadership. To venture forth, seek adventure and try your best — even when you are not certain you will succeed — is the heart of the experience.',
      ],
      quote: 'The influence of the ideas these students take home goes far and deep into their lives — and, through them, to others.',
    },
    noun: 'program',
    servicesTitle: 'Every course includes',
    services: [
      'Leave No Trace principles',
      'Camping & equipment set-up',
      'Safety standards and briefings',
      'Navigation with map & compass',
      'Journaling & personal reflection',
      'Trained, first-aid certified instructors',
      'Follow-up sessions back at school',
    ],
  },
};

Object.assign(PROGRAM_DETAILS, TREK_DETAILS, EXPEDITION_DETAILS, TOUR_DETAILS, FAMILY_DETAILS, SPECIAL_DETAILS);

/* ----------------------------------------------------------------- Services */

export const SERVICE_GROUPS = [
  {
    name: 'Arrival & Travel', image: 'hh-028.jpg', alt: 'Corporate conference audience in a tent',
    items: [
      'Meet and assist at the airport',
      'Transfer to your place of stay',
      'Advance booking and confirmation of hotels, other accommodation and meals',
      'Transport throughout — cars, vans, coaches and four-wheel jeeps as required',
      'Travel documents and coordination of flight schedules',
    ],
  },
  {
    name: 'Permits & Paperwork', image: 'hh-001.jpg', alt: 'Traditional seating laid out at camp',
    items: [
      'Assistance with customs clearance and visa requirements',
      'Permit processing for trekking',
      'Permits for filming in Pakistan',
      'Meetings with government officials, friends and colleagues in Pakistan',
      'Facilitation of financial provisions',
    ],
  },
  {
    name: 'Camping & Equipment', image: 'hh-062.jpg', alt: 'Camping tent set up at a desert campsite',
    items: [
      'Tents, sleeping mattresses and sleeping bags',
      'Toilet facilities, stools and tables',
      'Kitchen equipment, fuel, crockery and camp fires',
      'Rafts for white water rafting',
      'Camels for desert safaris',
    ],
  },
  {
    name: 'Guides & Adventure', image: 'hh-040.jpg', alt: 'Participant rappelling during an outdoor activity',
    items: [
      'Local guides throughout your tour',
      'Local trainers for rock climbing, white water rafting and other adventure activities',
      'Cricket tours for foreign visitors in Pakistan, and for Pakistanis abroad',
      'Support for film crews during documentaries and shoots',
    ],
  },
  {
    name: 'Safety & Rescue', image: 'hh-022.jpg', alt: 'Bonfire at night camp',
    items: [
      'Safety gear for adventure tours and expeditions',
      'Medical treatment if required',
      'Emergency helicopter rescue',
      'Emergency evacuation from the mountains or anywhere in Pakistan',
    ],
  },
];

/* ------------------------------------------------------------------ Gallery */

export type PhotoCategory = 'events' | 'camps' | 'adventure';

export const PHOTOS: { file: string; alt: string; category: PhotoCategory }[] = [
  { file: 'hh-004.jpg', alt: 'Event camp in the hills at sunset', category: 'events' },
  { file: 'hh-005.jpg', alt: 'Event tents and camp laid out below pine-covered hills', category: 'events' },
  { file: 'hh-007.jpg', alt: 'Trekking tents pitched at a mountain camp', category: 'camps' },
  { file: 'hh-040.jpg', alt: 'Rappelling during a team building activity', category: 'adventure' },
  { file: 'hh-003.jpg', alt: 'Camp site with event marquees and trekking tents', category: 'events' },
  { file: 'hh-028.jpg', alt: 'Corporate conference audience in a tent', category: 'events' },
  { file: 'hh-001.jpg', alt: 'Traditional seating laid out at camp', category: 'camps' },
  { file: 'hh-022.jpg', alt: 'Bonfire at night camp', category: 'camps' },
  { file: 'hh-006.jpg', alt: 'Luxury marquees with traditional floor seating', category: 'events' },
  { file: 'hh-062.jpg', alt: 'Camping tent at a desert campsite', category: 'camps' },
  { file: 'hh-002.jpg', alt: 'Luxury event tents set in the hills', category: 'events' },
  { file: 'hh-019.jpg', alt: 'Dining setup inside an event tent', category: 'events' },
  { file: 'hh-025.jpg', alt: 'Live band performing at an evening event', category: 'adventure' },
  { file: 'hh-tents-snow-peaks.jpg', alt: 'Trekkers resting by their tents on a meadow below snow peaks', category: 'camps' },
  { file: 'hh-fairy-meadows-lake.jpg', alt: 'Nanga Parbat reflected in a pool at Fairy Meadows', category: 'adventure' },
  { file: 'hh-forest-camp.jpg', alt: 'Trekking camp in a pine forest beside a mountain river', category: 'camps' },
  { file: 'hh-markhor.jpg', alt: 'Markhor on a rocky ridge', category: 'adventure' },
  { file: 'hh-forest-mess-tent.jpg', alt: 'Mess tent and tea table at a riverside camp', category: 'camps' },
  { file: 'hh-deosai-lake.jpg', alt: 'A high lake on the Deosai plateau', category: 'adventure' },
  { file: 'hh-trek-ice-wall.jpg', alt: 'Trekkers on a ridge facing a glaciated mountain wall', category: 'adventure' },
  { file: 'hh-meadow-tents.jpg', alt: 'Camp tents on a grassy terrace in the mountains', category: 'camps' },
  { file: 'hh-spring-flowers.jpg', alt: 'A trekker resting in a meadow of yellow spring flowers', category: 'adventure' },
];

/* -------------------------------------------------------------------- Misc */

export const EXPOS = ['ITB Berlin', 'WTM London', 'Spain', 'France', 'Thailand', 'New Zealand', 'Hong Kong', 'Dubai', 'South Africa', 'Sri Lanka', 'China'];

export const img = (file: string) => asset(`/images/himalayan/${file}`);
/** All site photos share these source dimensions */
export const IMG_W = 716;
export const IMG_H = 476;
