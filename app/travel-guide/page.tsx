import type { Metadata } from 'next';
import Link from 'next/link';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Pakistan Travel Guide',
  description: 'Know before you go — when to visit each region of Pakistan, realistic travel times, safety and official advisories, visas, altitude, packing and what affects the cost of a trip.',
};

/** Shown on the page; update whenever the practical advice below is re-checked */
const REVIEWED = 'October 2026';

const TOC = [
  ['when', 'When to Visit'], ['getting-around', 'Travel Times'], ['safety', 'Safety'],
  ['visas', 'Visas & Arrival'], ['altitude', 'Altitude & Packing'], ['costs', 'Trip Costs'],
];

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

// best = ideal months, ok = possible but hotter, colder or quieter. Taken from the destination and program pages.
const SEASONS: { place: string; href: string; best: number[]; ok?: number[]; note: string }[] = [
  { place: 'Hunza & Gilgit', href: '/destinations/hunza-valley', best: [5, 6, 7, 8, 9, 10], ok: [3, 4, 11], note: 'Blossom in spring, golden poplars in autumn' },
  { place: 'Skardu & Baltistan', href: '/destinations/skardu-valley', best: [4, 5, 6, 7, 8, 9, 10], note: 'Apricot blossom in April; Deosai open only in summer' },
  { place: 'High treks — K-2, passes', href: '/programs', best: [6, 7, 8, 9], ok: [5, 10], note: 'K-2 Base Camp runs May – September' },
  { place: 'Kaghan & Naran', href: '/destinations/kaghan-valley', best: [5, 6, 7, 8, 9], note: 'Babusar Pass opens in summer' },
  { place: 'Swat', href: '/destinations/swat-valley', best: [3, 4, 5, 6, 7, 8, 9, 10], ok: [11, 12, 1, 2], note: 'All year — skiing at Malam Jabba in winter' },
  { place: 'Lahore & Punjab cities', href: '/destinations/lahore', best: [10, 11, 12, 1, 2, 3], note: 'Very hot summers; monsoon July – August' },
  { place: 'Cholistan, Multan & Bahawalpur', href: '/destinations/cholistan', best: [11, 12, 1, 2], ok: [10, 3], note: 'Extreme summer heat' },
  { place: 'Sindh — Karachi, Moenjodaro', href: '/destinations/moenjodaro', best: [11, 12, 1, 2], ok: [10, 3], note: 'Long, hot summers' },
  { place: 'Quetta & Ziarat', href: '/destinations/quetta', best: [5, 6, 7, 8, 9], ok: [4, 10], note: 'Cool in summer; cold, snowy winters' },
  { place: 'The Makran coast', href: '/destinations/makran-coast', best: [10, 11, 12, 1, 2, 3], note: 'Hot and humid in summer' },
];

const ROUTES: [string, string, string][] = [
  ['Islamabad → Gilgit or Skardu', 'About 1 hour by air', 'Flights depend on clear weather and are often delayed or cancelled'],
  ['Islamabad → Gilgit', 'Usually two days by road', 'Along the Karakoram Highway, with a night at Besham or Chilas; in summer also via Naran and the Babusar Pass'],
  ['Gilgit → Hunza (Karimabad)', '2 – 3 hours', 'About 100 km up the Karakoram Highway'],
  ['Gilgit → Skardu', '6 – 8 hours', '241 km along the Indus gorge'],
  ['Islamabad → Naran', '6 – 7 hours', 'Via Abbottabad and the Kaghan valley'],
  ['Islamabad → Peshawar', 'About 2 hours', 'By motorway'],
  ['Islamabad → Lahore', '4 – 5 hours', 'By motorway'],
  ['Peshawar → Chitral', 'About 50 minutes by air', 'Weather permitting; by road it is a long day via Dir and the Lowari Tunnel'],
  ['Multan → Bahawalpur', 'About 2 hours', 'Bahawalpur is the gateway to Cholistan'],
  ['Quetta → Ziarat', 'About 3 hours', ''],
];

const ADVISORIES = [
  ['UK — FCDO travel advice', 'https://www.gov.uk/foreign-travel-advice/pakistan'],
  ['USA — State Department', 'https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Pakistan.html'],
  ['Australia — Smartraveller', 'https://www.smartraveller.gov.au/destinations/asia/pakistan'],
  ['Canada — Travel advice', 'https://travel.gc.ca/destinations/pakistan'],
];

const GRADES = [
  ['Easy', 'Gentle trails and meadows, generally below about 4,100 m. Fine for anyone who walks regularly.', 'Gujar Trails, Rupal Face, Deosai & Fairy Meadows'],
  ['Moderate', 'Hikes of 4 – 5 hours a day on rougher ground, camping up to about 4,500 m. Some trekking experience helps.', 'Rakaposhi Base Camp, Upper Hunza, Wakhan'],
  ['Strenuous', 'Long days on glaciers and moraine, high passes and camps above 5,000 m, for several weeks. You need to be fit and trained.', 'K-2 Base Camp, Circling Nanga Parbat, Shimshal'],
];

const PRICE_FACTORS = [
  'Group size — costs for vehicles, guides and cooks are shared, so per-person prices fall as groups grow',
  'Season — summer is the busy season in the north',
  'Hotel standard, from simple guesthouses to the best available in each town',
  'Flights or road — flying north saves days but depends on the weather',
  'Vehicle type — cars and coaches on main roads, four-wheel-drive jeeps beyond',
  'Permits, porters, camping crew and equipment on treks and expeditions',
  'Number of days, and whether you are travelling privately or as part of a group',
];

export default function TravelGuide() {
  return (
    <>
      <PageHero
        image="dest-skardu-valley.jpg"
        eyebrow="Pakistan Travel Guide"
        title={<>Know before you go — <em>honest answers</em> for planning a trip</>}
        intro="When to come, how long journeys really take, safety, visas, altitude and costs — the practical questions to settle before you book."
        crumbs={[{ label: 'Travel Guide' }]}
      />

      <div className={s.tocBar}>
        <nav className={`container ${s.toc}`} aria-label="On this page">
          {TOC.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <p className={`container ${s.reviewed}`}>Practical information last reviewed {REVIEWED}. Conditions change — we confirm the details for your dates when we send your program.</p>
      </div>

      <section id="when">
        <div className="container">
          <span className="eyebrow">When to Visit</span>
          <h2 className="title">Pakistan has a season for every region</h2>
          <p className="lead">The mountains are at their best from late spring to autumn. The plains, deserts and Sindh are best in the cool months from November to February. Spring blossom (March – April) and autumn colour (October – November) are the most photogenic times in the northern valleys.</p>

          <div className={s.tableWrap}>
            <table className={s.calendar}>
              <caption className="sr-only">Best months to visit each region</caption>
              <thead>
                <tr><th scope="col">Where</th>{MONTHS.map((m, i) => <th scope="col" key={i}>{m}</th>)}<th scope="col" className={s.noteCol}>Notes</th></tr>
              </thead>
              <tbody>
                {SEASONS.map(r => (
                  <tr key={r.place}>
                    <th scope="row"><Link href={r.href}>{r.place}</Link></th>
                    {MONTHS.map((_, i) => {
                      const m = i + 1;
                      const level = r.best.includes(m) ? 'best' : r.ok?.includes(m) ? 'ok' : 'off';
                      return <td key={i} className={s[level]} title={level === 'best' ? 'Best' : level === 'ok' ? 'Possible' : 'Not recommended'}><span className="sr-only">{level === 'best' ? 'Best' : level === 'ok' ? 'Possible' : '–'}</span></td>;
                    })}
                    <td className={s.noteCol}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.legend}><span className={s.best} /> Best <span className={s.ok} /> Possible — hotter, colder or quieter <span className={s.off} /> Not recommended</p>
        </div>
      </section>

      <section id="getting-around" className="tint">
        <div className="container">
          <span className="eyebrow">Transportation &amp; Travel Times</span>
          <h2 className="title">Distances look short — mountain roads are slow</h2>
          <p className="lead">Typical times in good conditions. Landslides, snow, roadworks and traffic can add hours, so a realistic itinerary leaves slack for delays and avoids mountain roads after dark.</p>

          <div className={s.tableWrap}>
            <table className={s.routes}>
              <thead><tr><th scope="col">Journey</th><th scope="col">Typical time</th><th scope="col">Good to know</th></tr></thead>
              <tbody>
                {ROUTES.map(([route, time, note]) => (
                  <tr key={route}><th scope="row">{route}</th><td>{time}</td><td>{note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={s.cards}>
            <div className="card">
              <h3>Flights to the north</h3>
              <p>The flights to Gilgit and Skardu are some of the most spectacular anywhere, but they only fly in clear weather. If a flight is grounded on one of our treks, we continue by road instead. Keep a spare day at the end of a northern trip before your international flight home.</p>
            </div>
            <div className="card">
              <h3>Vehicles</h3>
              <p>Cars, vans and coaches on the motorways and main roads; four-wheel-drive jeeps on mountain tracks such as the road to Askoli for K-2, Fairy Meadows or Deosai. See our <Link href="/services">services</Link> for everything we arrange.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="safety">
        <div className="container">
          <span className="eyebrow">Safety &amp; Travelling in Pakistan</span>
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
              <h3 className={s.mt}>Support on the ground</h3>
              <ul className="dash-list">
                <li>Local guides with you throughout</li>
                <li>First-aid trained trek leaders</li>
                <li>Safety gear for adventure activities</li>
                <li>Emergency evacuation and helicopter rescue arrangements</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="visas" className="tint">
        <div className="container">
          <span className="eyebrow">Flights, Visas &amp; Arrival</span>
          <h2 className="title">Getting here and getting started</h2>
          <div className={s.cards}>
            <div className="card">
              <h3>Visas</h3>
              <p>Most visitors apply online through the Government of Pakistan’s official visa system. Rules and fees depend on your nationality, so check the official site rather than third-party agents, and apply well ahead of travel.</p>
              <p><a className={s.ext} href="https://visa.nadra.gov.pk/" target="_blank" rel="noopener">Pakistan Online Visa System ↗</a></p>
            </div>
            <div className="card">
              <h3>Permits</h3>
              <p>Treks in restricted zones and climbs of peaks above 6,000 m need government permits, which take time — for expeditions, apply around three months ahead. We handle permit applications for our programs; see <Link href="/programs/expedition-logistics">expedition logistics</Link>.</p>
            </div>
            <div className="card">
              <h3>Arrival</h3>
              <p>Most trips start in Islamabad. We can meet you at the airport and take you to your hotel — see <Link href="/programs/vip-airport-meet-greet">airport meet &amp; greet</Link>. Arrive at least a day before any onward flight north, so a delayed international arrival does not cost you the connection.</p>
            </div>
            <div className="card">
              <h3>Getting to Pakistan</h3>
              <p>International flights arrive at Islamabad, Lahore and Karachi. Overland, the Khunjerab Pass links Pakistan with China in summer. More in <Link href="/about-pakistan#getting-here">About Pakistan</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="altitude">
        <div className="container">
          <span className="eyebrow">Altitude, Fitness &amp; Packing</span>
          <h2 className="title">How hard is it, and what should I bring?</h2>
          <p className="lead">Every trek on this site is graded. Choose one that matches the walking you already do — you will enjoy it far more.</p>
          <div className={s.grades}>
            {GRADES.map(([grade, text, examples]) => (
              <div key={grade} className="card">
                <h3>{grade}</h3>
                <p>{text}</p>
                <p className={s.examples}>For example: {examples}</p>
              </div>
            ))}
          </div>
          <div className={s.cards}>
            <div className="card">
              <h3>Altitude</h3>
              <p>Above about 2,500 m the body needs time to adjust. Our treks climb slowly to allow for acclimatization, and guides watch for the signs of acute mountain sickness — headache, nausea, poor sleep, breathlessness. The only cure is to descend, and your guide may ask you to go down if symptoms persist. Talk to your doctor before a high trek if you have a heart, lung or other chronic condition.</p>
            </div>
            <div className="card">
              <h3>Packing &amp; connectivity</h3>
              <p>Bring layers: days can be hot in the valleys and nights freezing at camp. On treks you need broken-in boots, a four-season sleeping bag and a 40 – 45 litre daypack. Our full <Link href="/programs/trip-organization">packing list</Link> covers the rest. Mobile signal is good in towns but patchy or absent on trek, so tell family when to expect to hear from you.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="costs" className="tint">
        <div className="container">
          <span className="eyebrow">Trip Costs &amp; What’s Included</span>
          <h2 className="title">What shapes the price of a trip</h2>
          <div className={s.cols}>
            <div>
              <p>Every trip is priced for your group, dates and choices, so we quote rather than list one fixed price. These are the things that make the biggest difference:</p>
              <ul className={`dash-list ${s.mt}`}>{PRICE_FACTORS.map(f => <li key={f}>{f}</li>)}</ul>
            </div>
            <div className="card">
              <h3>Before you book</h3>
              <p>Each program page lists the services included on that trip. Your written quotation sets out exactly what is and is not included — international flights, travel insurance, tips and personal expenses are usually extra — along with the deposit, when the balance is due and the cancellation terms.</p>
              <p>Ask us about anything that is not clear before you pay.</p>
              <Link className="btn btn-gold" href="/plan-your-trip">Find the right trip →</Link>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
