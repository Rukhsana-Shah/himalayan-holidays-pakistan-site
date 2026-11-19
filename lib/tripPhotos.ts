// Himalayan Holidays' own photos from guest trips, in public/images/himalayan/trip-*.jpg.
// Shown in the "From our trips" galleries on program and destination pages, and on the company profile.
// Our own photos, so unlike the Wikimedia Commons ones they need no credit.

export type TripPhoto = { file: string; alt: string };

/** The Pakistan–China border on the Karakoram Highway */
export const KHUNJERAB: TripPhoto[] = [
  { file: 'trip-khunjerab-pakistan-pillar.jpg', alt: 'The Pakistan boundary pillar at the Khunjerab Pass' },
  { file: 'trip-khunjerab-china-pillar.jpg', alt: 'The China boundary pillar at the Khunjerab Pass' },
  { file: 'trip-riders-khunjerab.jpg', alt: 'Motorbike riders stopped below snow-covered peaks near the Khunjerab Pass' },
  { file: 'trip-rider-khunjerab-road.jpg', alt: 'A rider on the Karakoram Highway near the Khunjerab Pass' },
];

/** Our guests' motorbike journey up the Karakoram Highway */
export const KKH_RIDE: TripPhoto[] = [
  { file: 'trip-riders-mountain-road.jpg', alt: 'Riders and Himalayan Holidays motorbikes on a bend of the Karakoram Highway' },
  { file: 'trip-bike-glacier.jpg', alt: 'A Himalayan Holidays motorbike in front of snow peaks and a glacier' },
  { file: 'trip-riders-group.jpg', alt: 'A group of riders with their motorbikes in a mountain gorge' },
  { file: 'trip-riders-gorge.jpg', alt: 'Riders taking photos beside the highway in a mountain gorge' },
  { file: 'trip-rider-thumbs-up.jpg', alt: 'A rider giving a thumbs up beside a Himalayan Holidays motorbike' },
  { file: 'trip-bike-helmet-peaks.jpg', alt: 'A helmet resting on a motorbike seat below snow-capped mountains' },
  { file: 'trip-rider-portrait.jpg', alt: 'A rider fastening a helmet before setting off' },
];

/** Crossing Attabad Lake by boat, Upper Hunza */
export const ATTABAD: TripPhoto[] = [
  { file: 'trip-attabad-bikes-boat.jpg', alt: 'Motorbikes on a boat crossing Attabad Lake at sunset' },
  { file: 'trip-attabad-boat.jpg', alt: 'Guests and crew on a boat on the turquoise water of Attabad Lake' },
  { file: 'trip-attabad-ferry.jpg', alt: 'A Himalayan Holidays motorbike on the boat across Attabad Lake' },
];

/** Lake Saiful Muluk, above Naran in the Kaghan valley */
export const SAIFUL_MULUK: TripPhoto[] = [
  { file: 'trip-saiful-muluk-group.jpg', alt: 'A tour group together at Lake Saiful Muluk' },
  { file: 'trip-saiful-muluk-rest.jpg', alt: 'Guests resting on charpais above Lake Saiful Muluk' },
  { file: 'trip-saiful-muluk-charpai.jpg', alt: 'Tea on charpais beside the green water of Lake Saiful Muluk' },
  { file: 'trip-saiful-muluk-photo.jpg', alt: 'Guests laughing and taking photos at Lake Saiful Muluk' },
];

/** Our team, branded motorbikes and T-shirts */
export const TEAM: TripPhoto[] = [
  { file: 'trip-team-bikes.jpg', alt: 'Himalayan Holidays team in company T-shirts beside the tour motorbikes' },
  { file: 'trip-team-tshirt.jpg', alt: 'The Himalayan Holidays logo on a team T-shirt' },
  { file: 'trip-bike-branding-khunjerab.jpg', alt: 'A Himalayan Holidays motorbike with guests at the Khunjerab Pass' },
  { file: 'trip-saiful-muluk-group.jpg', alt: 'Guests and guides together at Lake Saiful Muluk' },
];

/** Snow leopard and ibex from our wildlife trips in Gilgit-Baltistan */
export const WILDLIFE: TripPhoto[] = [
  { file: 'wild-snow-leopard-cubs.jpg', alt: 'Two snow leopard cubs at an ibex kill' },
  { file: 'wild-snow-leopard-portrait.jpg', alt: 'Snow leopard portrait' },
  { file: 'wild-ibex-snow-slope.jpg', alt: 'Himalayan ibex herd on a snowy slope' },
  { file: 'wild-ibex-boulders.jpg', alt: 'Ibex moving through boulders' },
  { file: 'wild-ibex-thicket.jpg', alt: 'Ibex males at the edge of a winter thicket' },
];
