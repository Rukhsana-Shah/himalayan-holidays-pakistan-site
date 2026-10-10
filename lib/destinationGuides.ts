// Decision-making notes for the main destinations: shown as "Is it right for you?" on each
// destination page and side by side on /compare. Suggestions, not fixed itineraries.

import { findDestination, type Destination } from './destinations';

export type DestinationGuide = {
  /** Suggested time on the ground */
  duration: string;
  /** How much walking or effort to expect */
  activity: string;
  /** Who it suits best */
  bestFor: string;
  /** Slugs of destinations that combine well with this one */
  combine: string[];
};

export const DESTINATION_GUIDES: Record<string, DestinationGuide> = {
  'hunza-valley': {
    duration: '3 – 5 days in the valley — a week or more from Islamabad by road',
    activity: 'Easy sightseeing, with optional walks to viewpoints, forts and glaciers',
    bestFor: 'First-time visitors to the north, families and photographers — scenery, forts and village life',
    combine: ['gilgit-valley', 'skardu-valley', 'karakoram-highway'],
  },
  'skardu-valley': {
    duration: '3 – 5 days, with day trips to Shigar, Khaplu or Deosai',
    activity: 'Sightseeing by road and jeep; the starting point for K-2 and Baltoro treks',
    bestFor: 'Lakes, cold deserts and big-mountain views — and trekkers heading for the Karakoram',
    combine: ['hunza-valley', 'gilgit-valley'],
  },
  'gilgit-valley': {
    duration: '1 – 2 days, usually as a stop on the way north',
    activity: 'Easy, with optional day trips to Naltar or Kargah',
    bestFor: 'A base for Hunza, Skardu and Naltar; polo fans in early November',
    combine: ['hunza-valley', 'skardu-valley', 'kaghan-valley'],
  },
  'karakoram-highway': {
    duration: '7 – 15 days to travel it properly, with stops along the way',
    activity: 'A road journey — long drives broken by short walks and sightseeing',
    bestFor: 'Road-trippers and anyone wanting to see the change from the plains to the high Karakoram',
    combine: ['hunza-valley', 'gilgit-valley', 'indus-karakoram-highway'],
  },
  'kaghan-valley': {
    duration: '3 – 5 days',
    activity: 'Easy sightseeing and short walks, such as to Lake Saiful Muluk',
    bestFor: 'A summer escape close to Islamabad — families and shorter trips',
    combine: ['gilgit-valley', 'hunza-valley'],
  },
  'swat-valley': {
    duration: '3 – 4 days',
    activity: 'Easy sightseeing, with walks in the upper valley around Kalam',
    bestFor: 'Green valleys, Buddhist heritage and winter skiing at Malam Jabba',
    combine: ['peshawar', 'chitral-kalash'],
  },
  'chitral-kalash': {
    duration: '4 – 6 days',
    activity: 'Easy to moderate — village walks and mountain roads',
    bestFor: 'Kalash culture and festivals, beneath the peaks of the Hindukush',
    combine: ['swat-valley', 'peshawar'],
  },
  'peshawar': {
    duration: '1 – 2 days',
    activity: 'Easy city sightseeing on foot and by car',
    bestFor: 'Old bazaars, the Peshawar Museum and Gandhara history',
    combine: ['swat-valley', 'chitral-kalash'],
  },
  'lahore': {
    duration: '2 – 3 days',
    activity: 'Easy city sightseeing',
    bestFor: 'Mughal architecture, food and culture — and the flag ceremony at Wagah',
    combine: ['multan', 'bahawalpur', 'cholistan'],
  },
  'multan': {
    duration: '1 – 2 days',
    activity: 'Easy city sightseeing',
    bestFor: 'Sufi shrines, blue tilework and crafts',
    combine: ['bahawalpur', 'cholistan', 'lahore'],
  },
  'bahawalpur': {
    duration: '1 – 2 days',
    activity: 'Easy sightseeing',
    bestFor: 'Palaces of the former princely state, and the gateway to Cholistan',
    combine: ['cholistan', 'multan'],
  },
  'cholistan': {
    duration: '2 – 5 days by jeep or camel',
    activity: 'Moderate — camel riding and desert camping',
    bestFor: 'Desert forts and camel safaris in the cool winter months',
    combine: ['bahawalpur', 'multan', 'lahore'],
  },
  'karachi': {
    duration: '1 – 2 days',
    activity: 'Easy city sightseeing',
    bestFor: 'Arriving or leaving via the south — museums, markets and the sea',
    combine: ['hyderabad', 'thar', 'moenjodaro'],
  },
  'moenjodaro': {
    duration: '1 day, from Sukkur or Larkana',
    activity: 'Easy walking around the excavated city',
    bestFor: 'Archaeology and the Indus civilization',
    combine: ['sukkur', 'rohri', 'karachi'],
  },
  'thar': {
    duration: '2 – 3 days',
    activity: 'Easy — village visits by road',
    bestFor: 'Desert village life, temples and crafts',
    combine: ['karachi', 'hyderabad'],
  },
  'quetta': {
    duration: '2 days',
    activity: 'Easy sightseeing',
    bestFor: 'Orchards, bazaars and the base for Ziarat',
    combine: ['ziarat', 'bolan-pass'],
  },
  'ziarat': {
    duration: '1 – 2 days',
    activity: 'Easy — walks in the juniper forest',
    bestFor: 'A cool summer retreat, and the Quaid-e-Azam Residency',
    combine: ['quetta'],
  },
};

/** The destination's own "When to go" note, or its season fact */
export function whenToGo(d: Destination): string | undefined {
  return d.info?.find(i => i.title === 'When to go')?.text
    ?? d.facts?.find(f => /season|best time/i.test(f.label))?.value;
}

/** How to get there, from the destination's practical notes */
export function gettingThere(d: Destination): string | undefined {
  const notes = d.info?.filter(i => /getting there|by air|by road/i.test(i.title)).map(i => i.text);
  return notes?.length ? notes.join(' ') : undefined;
}

export const combinesWith = (slug: string) =>
  (DESTINATION_GUIDES[slug]?.combine ?? []).map(findDestination).filter((d): d is Destination => !!d);
