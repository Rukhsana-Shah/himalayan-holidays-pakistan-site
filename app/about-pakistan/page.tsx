import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import PhotoCredits from '@/components/PhotoCredits';
import { REGIONS, img } from '@/lib/data';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'About Pakistan',
  description: 'About Pakistan for travellers — history, geography, climate, key facts, how to get there, getting around, shopping, food and travel etiquette.',
};

const TOC = [
  ['history', 'History'], ['geography', 'Geography'], ['facts', 'Key Facts'], ['getting-here', 'Getting Here'],
  ['getting-around', 'Getting Around'], ['etiquette', 'Travel Tips'], ['regions', 'Regions'],
];

const SEASONS = [
  ['Winter', 'December – February', 'dest-swat-valley.jpg'],
  ['Spring', 'March – April', 'prog-masherbrum.jpg'],
  ['Summer', 'May – September', 'dest-kaghan-valley.jpg'],
  ['Autumn', 'October – November', 'dest-skardu-valley.jpg'],
];

const FACTS: [string, React.ReactNode][] = [
  ['Capital', 'Islamabad'],
  ['Area', '803,940 sq km'],
  ['Population', <>130.58 million <small>(1998 census)</small></>],
  ['Languages', 'Urdu (national), English (official); Punjabi, Sindhi, Pashto, Balochi'],
  ['Religion', 'Muslim 97%, Hindu 1.5%, Christian 1%, others'],
  ['Currency', 'Pakistani Rupee (100 paisa = 1 rupee)'],
  ['Time zone', 'GMT +5 hours'],
  ['Electricity', '220 V, 50 Hz AC'],
  ['Driving', 'On the left; international licence valid; minimum age 18'],
];

const ARRIVE = [
  ['By air', 'More than 25 international airlines connect Pakistan with over 40 countries. The main international airports are Karachi, Islamabad/Rawalpindi and Lahore.'],
  ['By land', 'The Khunjerab Pass on the Karakoram Highway links Pakistan with China (May – October for groups, into November for individuals). Wagah is the land border crossing with India, open daily.'],
  ['By sea', 'There are currently no regular passenger sea services to Pakistan.'],
];

const AROUND = [
  ['Air', 'PIA serves domestic airports across the country, alongside private airlines.'],
  ['Road', 'An extensive network including the historic Grand Trunk Road, the Karakoram Highway and modern motorways.'],
  ['Rail', 'A railway network of around 12,700 km, with discounts available for tourists.'],
  ['Local transport', 'Taxis, auto-rickshaws, buses and the traditional horse-drawn tonga.'],
];

const TIPS = [
  ['Shopping', 'Exquisite handicrafts — hand-woven carpets, marble pieces, copper and brass, carved woodwork and embroidered clothing.'],
  ['Food', 'Pakistani cuisine draws on the culinary traditions of the Mughals, Turks, Central Asians and Iranians — rich curries, rice dishes and grilled meats.'],
  ['What to wear', 'Lightweight cotton for most of the year, with warm layers for winter in the north. Women are advised to dress modestly.'],
];

const GOOD_TO_KNOW = [
  'Photography of military installations, bridges and airports is prohibited',
  'Ask permission before photographing women',
  'Avoid travelling on mountain roads at night',
  'Do not swim in northern rivers',
];

const Cards = ({ items, cols }: { items: string[][]; cols?: 3 }) => (
  <div className={`${s.cards}${cols === 3 ? ` ${s.three}` : ''}`}>
    {items.map(([h, p]) => <div className="card" key={h}><h3>{h}</h3><p>{p}</p></div>)}
  </div>
);

export default function AboutPakistan() {
  return (
    <>
      <PageHero
        image="hh-003.jpg"
        eyebrow="About Pakistan"
        title={<>4,500 years of history, <em>from the Indus to the Karakoram</em></>}
        intro="Everything you need to know before you travel — history, geography, seasons and practical tips."
        crumbs={[{ label: 'About Pakistan' }]}
      />

      <div className={s.tocBar}>
        <nav className={`container ${s.toc}`} aria-label="On this page">
          {TOC.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </div>

      <section id="history">
        <div className={`container ${s.prose}`}>
          <span className="eyebrow">History</span>
          <h2 className="title">A crossroads of civilizations</h2>
          <p>Pakistan’s recorded history spans around 4,500 years, beginning with the advanced Indus Valley civilization, whose cities were uncovered at Harappa and Moenjodaro. The region then saw successive waves of settlers and conquerors — the Aryans around 1500 B.C., the Persians, the Greeks under Alexander, and the Arabs from 712 A.D.</p>
          <p>Muslim rule dominated from the 10th century until the arrival of the British. Under the leadership of Muhammad Ali Jinnah, Pakistan emerged on the world map as a sovereign state on 14th August, 1947.</p>
          <p>Today Pakistan is an Islamic republic with its capital at Islamabad. Its parliament consists of the National Assembly and the Senate, and the government is led by the Prime Minister.</p>
        </div>
      </section>

      <section id="geography" className="tint">
        <div className={`container ${s.prose}`}>
          <span className="eyebrow">Geography &amp; Climate</span>
          <h2 className="title">From the world’s highest peaks to the Arabian Sea</h2>
          <p>Lying between latitudes 24° and 37° N and longitudes 62° and 75° E, Pakistan borders Iran, Afghanistan, China and India, with a coastline on the Arabian Sea. The north is dominated by the Himalaya, Karakoram and Hindukush ranges; Punjab spreads across fertile alluvial plains; Sindh holds desert; and Baluchistan is an arid plateau.</p>
          <div className={s.seasons}>
            {SEASONS.map(([n, m, photo]) => (
              <div key={n} style={{ '--bg': `url('${img(photo)}')` } as CSSProperties}><b>{n}</b>{m}</div>
            ))}
          </div>
          <PhotoCredits files={SEASONS.map(x => x[2])} />
        </div>
      </section>

      <section id="facts">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Key Facts</span>
            <h2 className="title">Pakistan at a glance</h2>
          </div>
          <dl className={s.facts}>
            {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </section>

      <section id="getting-here" className="tint">
        <div className="container">
          <div className="center">
            <span className="eyebrow">How to Arrive</span>
            <h2 className="title">Getting to Pakistan</h2>
          </div>
          <Cards items={ARRIVE} cols={3} />
        </div>
      </section>

      <section id="getting-around">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Domestic Travel</span>
            <h2 className="title">Getting around</h2>
          </div>
          <Cards items={AROUND} />
        </div>
      </section>

      <section id="etiquette" className="tint">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Travel Tips</span>
            <h2 className="title">Shopping, food &amp; etiquette</h2>
          </div>
          <div className={s.cards}>
            {TIPS.map(([h, p]) => <div className="card" key={h}><h3>{h}</h3><p>{p}</p></div>)}
            <div className="card">
              <h3>Good to know</h3>
              <ul className="dash-list">{GOOD_TO_KNOW.map(t => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section id="regions">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Explore</span>
            <h2 className="title">The regions of Pakistan</h2>
          </div>
          <div className={s.regions}>
            {REGIONS.map(r => (
              <Link key={r.key} href={`/destinations#${r.key}`} style={{ '--bg': `url('${img(r.image)}')` } as CSSProperties}>
                <b>{r.name}</b><span>{r.tagline}</span>
              </Link>
            ))}
          </div>
          <PhotoCredits files={REGIONS.map(r => r.image)} />
        </div>
      </section>

      <Cta />
    </>
  );
}
