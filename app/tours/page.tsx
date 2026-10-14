import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import PhotoCredits from '@/components/PhotoCredits';
import ProgramCards from '@/components/ProgramCards';
import { IMG_H, IMG_W, PROGRAMS, enquiryHref, img } from '@/lib/data';
import { TOUR_SERVICES } from '@/lib/programs/tours';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Tours in Pakistan',
  description: 'Guided tours of Pakistan by Himalayan Holidays, Islamabad — Hunza blossom and autumn colours, Skardu and Baltistan, the Kalash festivals, Shandur polo, the Gandhara Buddhist trail, Sikh heritage and the Indus valley.',
};

const TOURS = PROGRAMS.filter(p => p.category === 'tour');

/** Listed with the tours, though filed under Special Interest */
const CYCLING = PROGRAMS.filter(p => p.slug === 'karakoram-highway-cycling');

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Months each tour runs (1 = January), matching the seasons on the tour pages */
const CALENDAR: Record<string, number[]> = {
  'hunza-blossom-autumn': [4, 10],
  'skardu-baltistan': [5, 6, 7, 8, 9, 10],
  'northern-pakistan-grand-tour': [6, 7, 8, 9],
  'kalash-festivals': [5, 8, 12],
  'shandur-polo-festival': [7],
  'gandhara-buddhist-trail': [3, 4, 5, 9, 10, 11],
  'sikh-heritage-tour': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  'southern-pakistan-heritage': [11, 12, 1, 2, 3],
};

const WAYS = [
  { title: 'Private & tailor-made', text: 'Every tour runs privately, for your own group, on the dates you choose. Use our itineraries as a starting point and we will add days, drop places or join two tours together.' },
  { title: 'Guides who know the valleys', text: 'Licensed English-speaking guides, many of them from the regions they show you, with drivers who know the mountain roads in every season.' },
  { title: 'Forts, palaces & guest houses', text: 'Comfortable hotels throughout, with heritage stays where they exist, such as the restored Shigar Fort and Khaplu Palace in Baltistan.' },
];

export default function Tours() {
  return (
    <>
      <PageHero
        image="dest-hunza-valley.jpg"
        eyebrow="Tours"
        title={<>Valleys, festivals &amp; <em>five thousand years</em> of history</>}
        intro="Guided tours across Pakistan — from blossom time in Hunza and polo on the Shandur Pass to the Buddhist monasteries of Gandhara and the ruins of Moenjodaro."
        crumbs={[{ label: 'Tours' }]}
      />

      <section>
        <div className="container split">
          <div>
            <span className="eyebrow">Touring Pakistan</span>
            <h2 className="title">See the country with people who live here</h2>
            <p>Pakistan packs the world’s highest mountain ranges, the Indus valley civilization, the art of Gandhara, Mughal Lahore and living cultures like the Kalash into a single country. Our tours bring them together at an easy pace, with no camping or hard walking.</p>
            <p>We have been running tours from Islamabad since 1999. Every program is a private journey for your own group, priced on your dates and group size.</p>
            <div className={s.facts}>
              <span><b>{TOURS.length}</b>signature tours</span>
              <span><b>5</b>provinces &amp; regions</span>
              <span><b>1999</b>guiding since</span>
            </div>
          </div>
          <Image src={img('hh-river-town.jpg')} alt="A river town in a green mountain valley" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </section>

      <section className="tint" id="tours">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Our Tours</span>
            <h2 className="title">Choose your journey</h2>
            <p className="lead">Each tour has a full day-by-day itinerary. Open one to see the route, the seasons and what is included.</p>
          </div>
          <div className={s.cards}><ProgramCards programs={[...TOURS, ...CYCLING]} /></div>
        </div>
      </section>

      <section id="calendar">
        <div className="container">
          <div className="center">
            <span className="eyebrow">When to Go</span>
            <h2 className="title">A tour for every month</h2>
            <p className="lead">The north opens from spring to autumn; Punjab and Sindh are at their best in the cool winter months. Festival tours follow their fixed dates.</p>
          </div>
          <div className={s.calendarWrap}>
            <table className={s.calendar}>
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Tour</span></th>
                  {MONTHS.map(m => <th scope="col" key={m}>{m}</th>)}
                </tr>
              </thead>
              <tbody>
                {TOURS.filter(t => t.slug && CALENDAR[t.slug]).map(t => (
                  <tr key={t.name}>
                    <th scope="row"><Link href={`/programs/${t.slug}`}>{t.name}</Link></th>
                    {MONTHS.map((m, i) => {
                      const on = CALENDAR[t.slug!].includes(i + 1);
                      return <td key={m} className={on ? s.on : undefined}>{on ? <span aria-label="Runs">●</span> : <span className="sr-only">—</span>}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="container">
          <div className="center">
            <span className="eyebrow">How We Travel</span>
            <h2 className="title">Your tour, your way</h2>
          </div>
          <div className={s.ways}>
            {WAYS.map((w, i) => (
              <div className="card" key={w.title}>
                <div className={s.num}>{String(i + 1).padStart(2, '0')}</div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
          <div className={`card ${s.included}`}>
            <div>
              <h3>Every tour includes</h3>
              <p>Prices depend on group size, dates and hotel standard — tell us your plans and we will send a quote.</p>
              <Link className="btn btn-teal" href={enquiryHref('Tour')}>Ask for a Quote →</Link>
            </div>
            <ul className="dash-list">{TOUR_SERVICES.map(x => <li key={x}>{x}</li>)}</ul>
          </div>
          <p className={s.more}>Looking for something else? See our <Link href="/programs">treks, family holidays and special interest programs</Link>, or step up to <Link href="/expeditions">a mountaineering expedition</Link>.</p>
          <PhotoCredits files={['dest-hunza-valley.jpg', 'hh-river-town.jpg', ...TOURS.map(t => t.image), ...CYCLING.map(t => t.image)]} />
        </div>
      </section>

      <Cta />
    </>
  );
}
