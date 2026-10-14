import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import PhotoCredits from '@/components/PhotoCredits';
import ProgramCards from '@/components/ProgramCards';
import { IMG_H, IMG_W, PROGRAMS, PROGRAM_DETAILS, enquiryHref, img } from '@/lib/data';
import { EXPEDITION_SERVICES, SERVICE_LEVELS } from '@/lib/programs/expeditions';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Mountaineering Expeditions',
  description: 'Mountaineering expeditions in the Karakoram and Himalaya by Himalayan Holidays, Islamabad — K-2, Broad Peak, Gasherbrum I & II, Nanga Parbat, Spantik, Laila Peak, Pastore Peak and the Trango Towers.',
};

const EXPEDITIONS = PROGRAMS.filter(p => p.category === 'expedition');

/** Each peak's height, duration and season, read from its card and program page */
const PEAKS = EXPEDITIONS.map(p => {
  const [height = '', days = ''] = (p.meta ?? '').split(' · ');
  const facts = PROGRAM_DETAILS[p.slug!].facts;
  return {
    ...p,
    height,
    days,
    metres: Number(height.match(/[\d,]+/)?.[0].replace(',', '') ?? 0),
    season: facts.find(f => f.label === 'Season')?.value,
  };
}).sort((a, b) => b.metres - a.metres);

/** Shown after the peaks, for teams that only need logistics */
const LOGISTICS = PROGRAMS.filter(p => p.slug === 'expedition-logistics');

const K2_METRES = 8611;

const STEPS = [
  { title: 'Permit & planning', text: 'Tell us your peak, route and dates — several months ahead. We apply for the permit, arrange the liaison officer and agree the plan and service level with your team.' },
  { title: 'Islamabad', text: 'We meet you at the airport, take you through the Ministry of Tourism briefing and the paperwork, and check your gear and food.' },
  { title: 'The approach', text: 'Fly or drive to Skardu, Gilgit or Chilas, then trek to base camp with porters carrying the expedition loads.' },
  { title: 'Base camp & the climb', text: 'Our cook and kitchen crew run base camp while you acclimatize and climb, with weather forecasts relayed to base camp throughout the climb.' },
  { title: 'The return', text: 'Back down the glacier to the road head, the debriefing in Islamabad and the flight home.' },
];

export default function Expeditions() {
  return (
    <>
      <PageHero
        image="hh-peaks-dawn.jpg"
        eyebrow="Mountaineering Expeditions"
        title={<>Climb the <em>giants</em> of the Karakoram</>}
        intro="Permits, logistics and support for expeditions to Pakistan’s highest peaks — from a first 6,000 m summit to K-2 itself."
        crumbs={[{ label: 'Expeditions' }]}
      />

      <section>
        <div className="container split">
          <Image src={img('hh-high-camp-dawn.jpg')} alt="Tents at a high camp at dawn" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
          <div>
            <span className="eyebrow">Expedition Support</span>
            <h2 className="title">Five of the fourteen 8,000&nbsp;m peaks are in Pakistan</h2>
            <p>K-2, Nanga Parbat, Gasherbrum I, Broad Peak and Gasherbrum II all rise in the north of Pakistan, along with more than a hundred peaks over 7,000 m. Most are reached by the Baltoro glacier, one of the longest outside the polar regions.</p>
            <p>We have supported climbing teams in the Karakoram and Himalaya for decades, from the German Trango Tower expedition to Reinhold Messner on Nanga Parbat in 2000. We handle the permit, the liaison officer, porters and base camp, so your team can focus on the mountain.</p>
            <div className={s.facts}>
              <span><b>5</b>peaks over 8,000 m</span>
              <span><b>{EXPEDITIONS.length}</b>expeditions offered</span>
              <span><b>8,611 m</b>K-2 summit</span>
            </div>
          </div>
        </div>
      </section>

      <section className="dark" id="peaks">
        <div className="container">
          <div className="center">
            <span className="eyebrow">The Peaks</span>
            <h2 className="title">From 6,000&nbsp;m to the top of the Karakoram</h2>
            <p className="lead">Our expeditions, highest first — each bar shows the summit against K-2.</p>
          </div>
          <ol className={s.peaks}>
            {PEAKS.map(p => (
              <li key={p.name}>
                <Link href={`/programs/${p.slug}`}>
                  <span className={s.peakName}>{p.name.replace(/ Expedition$/, '')}</span>
                  <span className={s.bar} style={{ '--w': `${(p.metres / K2_METRES) * 100}%` } as React.CSSProperties}><span /></span>
                  <span className={s.height}>{p.height}</span>
                  <span className={s.peakMeta}>{p.days}{p.season && ` · ${p.season}`}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="tint" id="expeditions">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Our Expeditions</span>
            <h2 className="title">Choose your mountain</h2>
            <p className="lead">Each page has the route, the season and a day-by-day plan from Islamabad to the summit and back.</p>
          </div>
          <div className={s.cards}><ProgramCards programs={[...EXPEDITIONS, ...LOGISTICS]} /></div>
        </div>
      </section>

      <section id="service">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Levels of Service</span>
            <h2 className="title">As much support as your team needs</h2>
          </div>
          <div className={s.levels}>
            {SERVICE_LEVELS.map(l => (
              <div className="card" key={l.name}>
                <span className={s.for}>{l.length}</span>
                <h3>{l.name}</h3>
                {l.text.map(p => <p key={p.slice(0, 40)}>{p}</p>)}
              </div>
            ))}
            <div className={`card ${s.included}`}>
              <h3>Every expedition includes</h3>
              <ul className="dash-list">{EXPEDITION_SERVICES.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="tint" id="how-it-works">
        <div className="container">
          <div className="center">
            <span className="eyebrow">How It Works</span>
            <h2 className="title">From permit to summit</h2>
          </div>
          <ol className={s.steps}>
            {STEPS.map((st, i) => (
              <li key={st.title}>
                <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
          <div className="center">
            <Link className="btn btn-teal" href={enquiryHref('Mountaineering Expedition')}>Plan an Expedition →</Link>
          </div>
          <p className={s.more}>Not ready for a summit? Walk to the foot of K-2 on the <Link href="/programs/k2-base-camp">K-2 Base Camp trek</Link>, or see all our <Link href="/programs">trekking routes</Link>.</p>
          <PhotoCredits files={['hh-peaks-dawn.jpg', 'hh-high-camp-dawn.jpg', ...EXPEDITIONS.map(e => e.image)]} />
        </div>
      </section>

      <Cta />
    </>
  );
}
