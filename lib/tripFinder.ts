// "Plan your trip" finder: a few questions, scored against the programs below.
// Durations, grades and seasons come from each program's own page (lib/programs/*) — keep them in sync.

export type Interest = 'mountains' | 'trekking' | 'heritage' | 'desert' | 'wildlife' | 'family';
export type Length = 'short' | 'week' | 'fortnight' | 'long';
export type When = 'mar-apr' | 'may-jun' | 'jul-aug' | 'sep-oct' | 'nov-feb' | 'undecided';
export type Pace = 'relaxed' | 'balanced' | 'active';

export type Answers = { interest?: Interest; length?: Length; when?: When; pace?: Pace };

type Option<T> = { value: T; label: string };

export const QUESTIONS: {
  [K in keyof Answers]-?: { title: string; options: Option<NonNullable<Answers[K]>>[] };
} = {
  interest: {
    title: 'What interests you most?',
    options: [
      { value: 'mountains', label: 'Mountain scenery, valleys and village life' },
      { value: 'trekking', label: 'Trekking and the great peaks' },
      { value: 'heritage', label: 'History, heritage and old cities' },
      { value: 'desert', label: 'Deserts, rivers and the plains' },
      { value: 'wildlife', label: 'Wildlife and photography' },
      { value: 'family', label: 'Short family or school outings' },
    ],
  },
  length: {
    title: 'How much time do you have?',
    options: [
      { value: 'short', label: 'A few days' },
      { value: 'week', label: 'About a week' },
      { value: 'fortnight', label: '10 – 16 days' },
      { value: 'long', label: '3 weeks or more' },
    ],
  },
  when: {
    title: 'When are you planning to travel?',
    options: [
      { value: 'mar-apr', label: 'March – April' },
      { value: 'may-jun', label: 'May – June' },
      { value: 'jul-aug', label: 'July – August' },
      { value: 'sep-oct', label: 'September – October' },
      { value: 'nov-feb', label: 'November – February' },
      { value: 'undecided', label: 'Not decided yet' },
    ],
  },
  pace: {
    title: 'What pace suits you?',
    options: [
      { value: 'relaxed', label: 'Relaxed — sightseeing by road, little walking' },
      { value: 'balanced', label: 'Balanced — some walks and easy treks' },
      { value: 'active', label: 'Active — long days on the trail, camping at altitude' },
    ],
  },
};

type Candidate = {
  /** Program name, as in PROGRAMS */
  name: string;
  interests: Interest[];
  /** Approximate days on the ground; `daysLabel` is what we show */
  days: number;
  daysLabel: string;
  /** Months (1–12) the trip runs; omitted when it is arranged on request */
  months?: number[];
  season: string;
  pace: Pace;
  grade: string;
};

const SUMMER = [5, 6, 7, 8, 9, 10];
const COOL = [10, 11, 12, 1, 2, 3];

export const CANDIDATES: Candidate[] = [
  { name: 'K-2 Base Camp Trek', interests: ['trekking'], days: 22, daysLabel: '22 days', months: [5, 6, 7, 8, 9], season: 'May – September', pace: 'active', grade: 'Strenuous' },
  { name: 'Circling The Nangaparbat', interests: ['trekking'], days: 22, daysLabel: '22 days', months: [6, 7, 8, 9], season: 'Summer', pace: 'active', grade: 'Strenuous, glacier crossing' },
  { name: 'Shimshal, Chapchingol Pass Trek & Sonia Peak', interests: ['trekking'], days: 17, daysLabel: '17 days', months: [6, 7, 8, 9], season: 'Summer', pace: 'active', grade: 'Strenuous' },
  { name: 'The Ancient Wakhan Corridor', interests: ['trekking', 'mountains'], days: 22, daysLabel: '22 days', months: [6, 7, 8, 9, 10], season: 'June – October', pace: 'active', grade: 'Moderate' },
  { name: 'Upper Hunza Trek', interests: ['trekking', 'mountains'], days: 11, daysLabel: '11 trekking days', months: SUMMER, season: 'May – October', pace: 'active', grade: 'Moderate' },
  { name: 'Rakaposhi Hunza Base Camp', interests: ['trekking', 'mountains'], days: 9, daysLabel: '9 trekking days', months: SUMMER, season: 'May – October', pace: 'balanced', grade: 'Moderate' },
  { name: 'Thale La & Mashabrum Trek', interests: ['trekking'], days: 8, daysLabel: '8 trekking days', months: [6, 7, 8, 9, 10], season: 'June – October', pace: 'active', grade: 'Moderate' },
  { name: 'Nanga Parbat Rupal Face Trek', interests: ['trekking', 'mountains'], days: 9, daysLabel: '9 days', months: [5, 6, 7, 8, 9], season: 'May – September', pace: 'balanced', grade: 'Easy' },
  { name: 'Deosai & Fairy Meadows', interests: ['mountains', 'trekking', 'wildlife'], days: 14, daysLabel: '14 days', months: [7, 8, 9], season: 'July – September', pace: 'balanced', grade: 'Easy' },
  { name: 'Pony Trek on the Gujar Trails', interests: ['mountains', 'trekking', 'family'], days: 12, daysLabel: '12 days', months: [7, 8, 9], season: 'July – September', pace: 'balanced', grade: 'Easy' },
  { name: 'Gilgit Baltistan Naran Tour', interests: ['mountains', 'heritage'], days: 15, daysLabel: '15 days', months: SUMMER, season: 'May – October', pace: 'relaxed', grade: 'Sightseeing by road' },
  { name: 'Kaghan-Naran Valley One Week Tour', interests: ['mountains', 'family'], days: 7, daysLabel: '7 days', months: [6, 7, 8, 9], season: 'Summer', pace: 'relaxed', grade: 'Sightseeing, short walks' },
  { name: 'Snow Leopard Photo Safari', interests: ['wildlife', 'trekking'], days: 8, daysLabel: '8 days (5 trekking)', season: 'On request', pace: 'balanced', grade: 'Moderate' },
  { name: 'Bhir Mound Taxila', interests: ['heritage'], days: 9, daysLabel: '9 days', months: [3, 4, 9, 10, 11], season: 'Spring & autumn', pace: 'relaxed', grade: 'Sightseeing' },
  { name: 'Cholistan Desert Camel Safari', interests: ['desert', 'heritage'], days: 5, daysLabel: '5 days', months: COOL, season: 'Cooler months', pace: 'balanced', grade: 'Camel & tents' },
  { name: 'Indus River Boat Safari', interests: ['desert', 'wildlife'], days: 5, daysLabel: '5 days', months: COOL, season: 'Winter, best for birds', pace: 'relaxed', grade: 'Boats & camps' },
  { name: 'Soon and Sakesar', interests: ['family', 'mountains'], days: 3, daysLabel: '3 days', season: 'On request', pace: 'relaxed', grade: 'Easy' },
  { name: 'Day Trip to Khewra Salt Mines', interests: ['family', 'heritage'], days: 1, daysLabel: '1 day', season: 'Year round', pace: 'relaxed', grade: 'Easy' },
  { name: 'K-2 Base Camp & Gondogoro La Trek', interests: ['trekking'], days: 21, daysLabel: '21 days', months: [6, 7, 8], season: 'Mid-June – August', pace: 'active', grade: 'Strenuous, glacier pass' },
  { name: 'Snow Lake & Hispar La Trek', interests: ['trekking'], days: 22, daysLabel: '22 days', months: [6, 7, 8], season: 'June – August', pace: 'active', grade: 'Strenuous, roped glacier travel' },
  { name: 'Fairy Meadows & Nanga Parbat Base Camp', interests: ['trekking', 'mountains'], days: 9, daysLabel: '9 days', months: [5, 6, 7, 8, 9, 10], season: 'May – October', pace: 'balanced', grade: 'Easy – moderate' },
  { name: 'Rash Lake Trek', interests: ['trekking', 'mountains'], days: 14, daysLabel: '14 days', months: [6, 7, 8, 9], season: 'June – September', pace: 'active', grade: 'Moderate, steep climb' },
  { name: 'Patundas Meadows Trek', interests: ['trekking', 'mountains', 'family'], days: 12, daysLabel: '12 days', months: SUMMER, season: 'May – October', pace: 'balanced', grade: 'Moderate' },
  { name: 'Nangma Valley Trek', interests: ['trekking', 'mountains'], days: 12, daysLabel: '12 days', months: [6, 7, 8, 9], season: 'June – September', pace: 'balanced', grade: 'Easy – moderate' },
  { name: 'Tirich Mir Base Camp Trek', interests: ['trekking'], days: 16, daysLabel: '16 days', months: [7, 8, 9], season: 'July – September', pace: 'active', grade: 'Moderate – strenuous' },
  { name: 'Hunza Blossom & Autumn Colours Tour', interests: ['mountains', 'family'], days: 10, daysLabel: '10 days', months: [4, 10, 11], season: 'April or late October', pace: 'relaxed', grade: 'Sightseeing by road' },
  { name: 'Skardu & Baltistan Tour', interests: ['mountains', 'heritage'], days: 10, daysLabel: '10 days', months: SUMMER, season: 'May – October', pace: 'relaxed', grade: 'Sightseeing, short walks' },
  { name: 'Northern Pakistan Grand Tour', interests: ['mountains', 'heritage'], days: 17, daysLabel: '17 days', months: [6, 7, 8, 9], season: 'June – September', pace: 'relaxed', grade: 'Sightseeing by road' },
  { name: 'Kalash Valleys Festival Tour', interests: ['heritage', 'mountains'], days: 9, daysLabel: '9 days', months: [5, 8, 12], season: 'May, August & December festivals', pace: 'relaxed', grade: 'Sightseeing' },
  { name: 'Shandur Polo Festival', interests: ['heritage', 'mountains'], days: 10, daysLabel: '10 days', months: [7], season: 'Early July', pace: 'relaxed', grade: 'Sightseeing & camping' },
  { name: 'Gandhara Buddhist Trail', interests: ['heritage'], days: 10, daysLabel: '10 days', months: [3, 4, 5, 9, 10, 11], season: 'Spring & autumn', pace: 'relaxed', grade: 'Sightseeing' },
  { name: 'Sikh Heritage Tour', interests: ['heritage'], days: 7, daysLabel: '7 days', season: 'Year round', pace: 'relaxed', grade: 'Sightseeing' },
  { name: 'Southern Pakistan Heritage Tour', interests: ['heritage', 'desert'], days: 13, daysLabel: '13 days', months: [11, 12, 1, 2, 3], season: 'November – March', pace: 'relaxed', grade: 'Sightseeing by road' },
  { name: 'White Water Rafting', interests: ['family'], days: 1, daysLabel: 'Half day', season: 'Depends on the river', pace: 'active', grade: 'Family to grade 5' },
];

const LENGTH_DAYS: Record<Length, [number, number]> = { short: [1, 5], week: [5, 9], fortnight: [9, 17], long: [17, 60] };
const WHEN_MONTHS: Record<Exclude<When, 'undecided'>, number[]> = {
  'mar-apr': [3, 4], 'may-jun': [5, 6], 'jul-aug': [7, 8], 'sep-oct': [9, 10], 'nov-feb': [11, 12, 1, 2],
};
const PACES: Pace[] = ['relaxed', 'balanced', 'active'];

export type Match = { candidate: Candidate; score: number; reasons: string[]; caveats: string[] };

/** Rank every candidate against the answers; best first. */
export function recommend(a: Required<Answers>): Match[] {
  return CANDIDATES.map(c => {
    let score = 0;
    const reasons: string[] = [];
    const caveats: string[] = [];

    if (c.interests[0] === a.interest) { score += 4; reasons.push('Matches what you are most interested in'); }
    else if (c.interests.includes(a.interest)) { score += 2; reasons.push('Touches on your main interest'); }

    const [min, max] = LENGTH_DAYS[a.length];
    if (c.days >= min && c.days <= max) { score += 3; reasons.push(`Fits your time: ${c.daysLabel}`); }
    else if (c.days < min) { score += 1; caveats.push(`Shorter than you have (${c.daysLabel}) — easy to combine with other places`); }
    else caveats.push(`Longer than you have (${c.daysLabel})`);

    if (a.when !== 'undecided') {
      if (!c.months) { score += 1; caveats.push(`Season: ${c.season.toLowerCase()} — ask us about your dates`); }
      else if (WHEN_MONTHS[a.when].some(m => c.months!.includes(m))) { score += 3; reasons.push(`In season then (${c.season})`); }
      else { score -= 3; caveats.push(`Out of season then — runs ${c.season}`); }
    }

    const gap = Math.abs(PACES.indexOf(c.pace) - PACES.indexOf(a.pace));
    if (gap === 0) { score += 2; reasons.push(`Suits your pace (${c.grade.toLowerCase()})`); }
    else if (gap === 2) { score -= 2; caveats.push(`A different pace from what you asked for (${c.grade.toLowerCase()})`); }

    return { candidate: c, score, reasons, caveats };
  }).sort((x, y) => y.score - x.score);
}

/** Plain-text summary of the answers, for the enquiry form */
export function describe(a: Required<Answers>): string {
  const label = <K extends keyof Answers>(k: K) =>
    (QUESTIONS[k].options as Option<string>[]).find(o => o.value === a[k])!.label;
  return [
    'From the trip finder:',
    `- Interest: ${label('interest')}`,
    `- Time: ${label('length')}`,
    `- When: ${label('when')}`,
    `- Pace: ${label('pace')}`,
  ].join('\n');
}
