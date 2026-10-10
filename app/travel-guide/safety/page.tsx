import Link from 'next/link';
import GuidePage, { guideMetadata } from '@/components/TravelGuide';
import s from '@/components/TravelGuide.module.css';

const SLUG = 'safety';
export const metadata = guideMetadata(SLUG);

const ADVISORIES = [
  ['UK — FCDO travel advice', 'https://www.gov.uk/foreign-travel-advice/pakistan'],
  ['USA — State Department', 'https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Pakistan.html'],
  ['Australia — Smartraveller', 'https://www.smartraveller.gov.au/destinations/asia/pakistan'],
  ['Canada — Travel advice', 'https://travel.gc.ca/destinations/pakistan'],
];

const GOOD_TO_KNOW = [
  'Photography of military installations, bridges and airports is prohibited',
  'Ask permission before photographing people, especially women',
  'Avoid travelling on mountain roads at night',
  'Do not swim in northern rivers',
  'Dress modestly, particularly in rural areas and at religious sites',
];

export default function Safety() {
  return (
    <GuidePage slug={SLUG} heading={<>Safety and <em>travelling in Pakistan</em></>}>
      <section>
        <div className="container">
          <span className="eyebrow">Before You Book</span>
          <h2 className="title">Read the official advice, then ask us about your route</h2>
          <div className={s.cols}>
            <div>
              <p>Travel advice differs from area to area and changes over time. Some border regions are closed to visitors or need special permits, while the main tourist routes in the north and the historic cities are visited by many travellers every year.</p>
              <p>Check your own government’s advice before you book and again before you travel, and make sure your travel insurance covers every region and activity on your itinerary — including trekking at altitude and helicopter evacuation if you are going into the mountains.</p>
              <p>If anything in the advice concerns you, tell us. We will explain the current situation on your route and suggest alternatives where needed.</p>
            </div>
            <div className="card">
              <h3>Official travel advisories</h3>
              <ul className={s.links}>
                {ADVISORIES.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener">{label} ↗</a></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="container">
          <div className={s.cards}>
            <div className="card">
              <h3>Support on the ground</h3>
              <ul className="dash-list">
                <li>Local guides with you throughout</li>
                <li>First-aid trained trek leaders</li>
                <li>Safety gear for adventure activities</li>
                <li>Medical treatment if required</li>
                <li>Emergency evacuation and helicopter rescue arrangements</li>
              </ul>
              <p className={s.mt}><Link href="/why-us">How we look after you</Link></p>
            </div>
            <div className="card">
              <h3>Good to know</h3>
              <ul className="dash-list">{GOOD_TO_KNOW.map(t => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
    </GuidePage>
  );
}
