// The Pakistan Travel Guide: a hub at /travel-guide and one page per topic at /travel-guide/<slug>.

/** Shown on every guide page; update whenever the practical advice is re-checked */
export const GUIDE_REVIEWED = 'October 2026';

export type GuidePage = {
  slug: string;
  /** Short name for the sub-navigation */
  nav: string;
  title: string;
  /** One line for the hub card and the page's meta description */
  summary: string;
  image: string;
};

export const GUIDE_PAGES: GuidePage[] = [
  { slug: 'when-to-visit', nav: 'When to Visit', title: 'When to visit Pakistan', image: 'dest-hunza-valley.jpg', summary: 'Season-by-season guidance for every region, with the best months for trekking, blossom and autumn colour.' },
  { slug: 'transport', nav: 'Travel Times', title: 'Transportation and travel times', image: 'dest-karakoram-highway.jpg', summary: 'Domestic flights, road transfers, realistic journey times on mountain roads and what happens when flights are grounded.' },
  { slug: 'safety', nav: 'Safety', title: 'Safety and travelling in Pakistan', image: 'dest-gilgit-valley.jpg', summary: 'Official travel advisories, insurance, and the support we provide on the ground.' },
  { slug: 'visas-and-arrival', nav: 'Visas & Arrival', title: 'Flights, visas and arrival', image: 'prog-airport.jpg', summary: 'Applying for a visa, trekking and climbing permits, airport pick-up and when to arrive.' },
  { slug: 'altitude-and-packing', nav: 'Altitude & Packing', title: 'Altitude, fitness and packing', image: 'prog-k2.jpg', summary: 'What our trek grades mean, altitude sickness, what to pack and staying in touch.' },
  { slug: 'trip-costs', nav: 'Trip Costs', title: 'Trip costs and what’s included', image: 'hh-003.jpg', summary: 'What shapes the price of a trip, what is included, and what to check before you pay.' },
];

export const guideHref = (slug: string) => `/travel-guide/${slug}`;
export const findGuidePage = (slug: string) => GUIDE_PAGES.find(p => p.slug === slug)!;
