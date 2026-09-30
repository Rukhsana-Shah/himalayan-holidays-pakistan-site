// Site content. Pages and components read from here — edit copy in one place.

export const LIVE_SITE = 'https://www.himalayanholidays.com.pk/';

export const CONTACT = {
  address: ['203, Musawat Building, Zero Point', 'G.P.O. Box No. 3067, Islamabad, Pakistan'],
  phone: { label: '+92-51-2202886', tel: '+92512202886' },
  mobile: { label: '+92-300-8509816', tel: '+923008509816' },
  email: 'najeeb@himalayanholidays.com.pk',
  altEmail: 'holidays@apollo.net.pk',
};

// `anchor` links are plain <a> hash links into the home page (region tabs listen for hash changes)
export const NAV: { href: string; label: string; anchor?: boolean }[] = [
  { href: '/why-us', label: 'Why Us' },
  { href: '/programs', label: 'Programs' },
  { href: '/services', label: 'Services' },
  { href: '/about-pakistan', label: 'About Pakistan' },
  { href: '/#regions', label: 'Maps', anchor: true },
  { href: '/gallery', label: 'Photo Gallery' },
  { href: '/contact', label: 'Contact Us' },
];

/* ------------------------------------------------------------------ Regions */

export type Region = {
  key: string;
  name: string;
  tagline: string;
  image: string;
  cities: { name: string; page: string }[];
};

export const REGIONS: Region[] = [
  {
    key: 'northern', name: 'Northern Areas', tagline: 'Karakoram, Himalaya & Hindukush', image: 'hh-005.jpg',
    cities: [
      { name: 'Skardu Valley', page: 'northern_skarduvalley.html' },
      { name: 'Gilgit Valley', page: 'northern_gilgitvalley.html' },
      { name: 'Hunza Valley', page: 'northern_hunzavalley.html' },
      { name: 'Karakoram Highway', page: 'northern_karakorumh.html' },
      { name: 'Indus & Karakoram Highway', page: 'northern_IndusKarakorumHighway.html' },
      { name: 'Kaghan Valley', page: 'northern_kaghanvalley.html' },
    ],
  },
  {
    key: 'nwfp', name: 'NWFP', tagline: 'Valleys, passes & the Kalash', image: 'hh-006.jpg',
    cities: [
      { name: 'Peshawar', page: 'nwfp_peshawar.html' },
      { name: 'Khyber Pass', page: 'nwfp_khyberpass.html' },
      { name: 'Swat Valley', page: 'nwfp_swatvalley.html' },
      { name: 'Chitral – Kafir Kalash', page: 'nwfp_chitral_kafir.html' },
    ],
  },
  {
    key: 'punjab', name: 'Punjab', tagline: 'Historic cities & the Cholistan desert', image: 'hh-062.jpg',
    cities: [
      { name: 'Lahore', page: 'punjab_lahore.html' },
      { name: 'Multan', page: 'punjab_multan.html' },
      { name: 'Bahawalpur', page: 'punjab_bahawalpur.html' },
      { name: 'Cholistan', page: 'punjab_cholistan.html' },
      { name: 'Sialkot', page: 'punjab_sialkot.html' },
      { name: 'Faisalabad', page: 'punjab_faisalabad.html' },
      { name: 'Gujranwala', page: 'punjab_gujranwala.html' },
      { name: 'Chiniot', page: 'punjab_chiniot.html' },
    ],
  },
  {
    key: 'sindh', name: 'Sindh', tagline: 'The Indus civilization & the Thar', image: 'hh-022.jpg',
    cities: [
      { name: 'Karachi', page: 'sindh_karachi.html' },
      { name: 'Hyderabad', page: 'sindh_hyderabad.html' },
      { name: 'Moenjodaro', page: 'sindh_moenjodaro.html' },
      { name: 'Sukkur', page: 'sindh_sukkur.html' },
      { name: 'Thar', page: 'sindh_thar.html' },
      { name: 'Rohri', page: 'sindh_rohri.html' },
    ],
  },
  {
    key: 'baluchistan', name: 'Baluchistan', tagline: 'Mountain passes & the Makran coast', image: 'hh-003.jpg',
    cities: [
      { name: 'Quetta', page: 'baluchistan_quetta.html' },
      { name: 'Ziarat', page: 'baluchistan_ziarat.html' },
      { name: 'Bolan Pass', page: 'baluchistan_bolanpass.html' },
      { name: 'Sibi', page: 'baluchistan_sibi.html' },
      { name: 'Taftan', page: 'baluchistan_taftan.html' },
      { name: 'The Makran Coast', page: 'baluchistan_makrancoast.html' },
    ],
  },
];

/* ----------------------------------------------------------------- Programs */

export type ProgramCategory = 'trek' | 'family' | 'special' | 'logistics';

export const PROGRAM_CATEGORIES: Record<ProgramCategory, string> = {
  trek: 'Expedition / Trekking',
  family: 'Family Holidays',
  special: 'Special Interest',
  logistics: 'Trip Organization',
};

export type Program = {
  name: string;
  category: ProgramCategory;
  /** Local detail page under /programs/[slug] (see PROGRAM_DETAILS) */
  slug?: string;
  /** Page on the live site, until a local detail page exists */
  livePage?: string;
  meta?: string;
};

export const PROGRAMS: Program[] = [
  { name: 'K-2 Base Camp Trek', category: 'trek', slug: 'k2-base-camp', meta: '22 days · Strenuous' },
  { name: 'Leadership Wilderness Expeditions', category: 'trek', livePage: 'LeadershipWildernessExpeditions.html' },
  { name: 'Karakoram Highway', category: 'trek', livePage: 'KarakoramHighway.html' },
  { name: 'Circling The Nangaparbat', category: 'trek', livePage: 'CirclingNangaparbat.html' },
  { name: 'Deosai & Fairy Meadows', category: 'trek', livePage: 'deosai_fairymeadows.html' },
  { name: 'Thale La & Mashabrum Trek', category: 'trek', livePage: 'ThaleLahAndMashabrumTrek.html' },
  { name: 'Rakaposhi Hunza Base Camp', category: 'trek', livePage: 'RakaposhiHunzaBaseCamp.html' },
  { name: 'Upper Hunza Trek', category: 'trek', livePage: 'UpperHunzaTrek.html' },
  { name: 'Shimshal, Chapchingol Pass Trek & Sonia Peak', category: 'trek', livePage: 'ShimshalChapchingolPassTrekAndSoniaPeak.html' },
  { name: 'Nanga Parbat Rupal Face Trek', category: 'trek', livePage: 'NangaParbatRupalFaceTrek.html' },
  { name: 'The Ancient Wakhan Corridor', category: 'trek', livePage: 'ancient_wakhan_corridor.html' },
  { name: 'Pony Trek on the Gujar Trails', category: 'trek', livePage: 'ponytrek_gujar_trail.html' },

  { name: 'Children Outdoor Education', category: 'family', livePage: 'ChildrenOutdoorEducation.html' },
  { name: 'Bushfire Awareness', category: 'family', livePage: 'BushfireAwareness.html' },
  { name: 'School Holidays', category: 'family', livePage: 'SchoolHolidays.html' },
  { name: 'Soon and Sakesar', category: 'family', livePage: 'SoonAndSakesar.html' },
  { name: 'White Water Rafting', category: 'family', livePage: 'WhiteWaterRafting.html' },
  { name: 'Day Trip to Khewra Salt Mines', category: 'family', livePage: 'KhewraSaltMines.html' },
  { name: 'Cholistan Desert Camel Safari', category: 'family', livePage: 'CholistanDesertCamelSafari.html' },
  { name: 'Indus River Boat Safari', category: 'family', livePage: 'IndusRiverBoatSafari.html' },
  { name: 'Environmental Education', category: 'family', livePage: 'EnvironmentalEducation.html' },
  { name: 'Gilgit Baltistan Naran Tour', category: 'family', livePage: 'GilgitBaltistanNaranTour.html' },
  { name: 'Kaghan-Naran Valley One Week Tour', category: 'family', livePage: 'KaghanNaranValleyOneWeekTour.html' },

  { name: 'Indus Harappa Civilization', category: 'special', livePage: 'Indus_Harrapa_Civilization.html' },
  { name: 'Bhir Mound Taxila', category: 'special', livePage: 'Bhir_Mound_Taxila.html' },
  { name: 'Snow Leopard Photo Safari', category: 'special', livePage: 'snowleopardphotosafari.html' },
  { name: 'Endangered Species', category: 'special', livePage: 'EndangeredSpecies.html' },
  { name: 'Wildlife Photo Hunting', category: 'special', livePage: 'WildlifePhotoHunting.html' },
  { name: 'Mountain Biking', category: 'special' },
  { name: 'Bird Watching', category: 'special' },
  { name: 'Winter Ski Tours', category: 'special' },

  { name: 'Trip Organization', category: 'logistics', livePage: 'trip.html' },
  { name: 'Corporate VIP Airport Meet & Greet — Islamabad', category: 'logistics', livePage: 'CorporateVIPAirportService.html' },
  { name: 'Logistical Services for Expeditions', category: 'logistics', livePage: 'LogisticalServicesforExpeditions.html' },
];

export const enquiryHref = (program: string) => `/contact?program=${encodeURIComponent(program)}`;

/** Where a program card links: local page, live-site page, or the enquiry form. */
export function programHref(p: Program): { href: string; external: boolean; cta: string } {
  if (p.slug) return { href: `/programs/${p.slug}`, external: false, cta: 'View program' };
  if (p.livePage) return { href: LIVE_SITE + p.livePage, external: true, cta: 'View program' };
  return { href: enquiryHref(p.name), external: false, cta: 'Enquire' };
}

export type ProgramDetail = {
  eyebrow: string;
  intro: string;
  hero: string;
  facts: { value: string; label: string }[];
  overviewTitle: string;
  overview: string;
  itinerary: { day: string; title: string; text: string }[];
  services: string[];
};

export const PROGRAM_DETAILS: Record<string, ProgramDetail> = {
  'k2-base-camp': {
    eyebrow: 'Expedition / Trekking',
    intro: 'Through the Karakoram range to the foot of K-2 — across the most heavily glaciated region of the world outside the polar regions.',
    hero: 'hh-007.jpg',
    facts: [
      { value: '22 days', label: 'Duration' },
      { value: 'Strenuous', label: 'Grade' },
      { value: '3,000 – 5,200 m', label: 'Altitude range' },
      { value: 'May – September', label: 'Best season' },
    ],
    overviewTitle: 'The Baltoro to Concordia',
    overview: 'This expedition crosses the Karakoram to K-2 Base Camp, traversing more than 55 km of the Baltoro glacier. Along the way the trail passes some of the most dramatic mountain scenery on earth — Trango Tower, Gasherbrum IV, Broad Peak — before reaching Concordia, where four of the world’s fourteen 8,000 m peaks come into view.',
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
};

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
];

/* -------------------------------------------------------------------- Misc */

export const EXPOS = ['ITB Berlin', 'WTM London', 'Spain', 'France', 'Thailand', 'New Zealand', 'Hong Kong', 'Dubai', 'South Africa', 'Sri Lanka', 'China'];

export const img = (file: string) => `/images/himalayan/${file}`;
/** All site photos share these source dimensions */
export const IMG_W = 716;
export const IMG_H = 476;
