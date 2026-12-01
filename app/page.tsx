import Image from 'next/image';
import Link from 'next/link';
import Cta from '@/components/Cta';
import PhotoGrid from '@/components/PhotoGrid';
import AwardSection from '@/components/AwardSection';
import Testimonials from '@/components/Testimonials';
import PhotoCredits from '@/components/PhotoCredits';
import RegionTabs from '@/components/RegionTabs';
import { EXPOS, IMG_H, IMG_W, REGIONS, img } from '@/lib/data';
import type { CSSProperties } from 'react';
import s from './home.module.css';

const HOME_PHOTOS = [
  { file: 'hh-004.jpg', alt: 'Event camp in the hills at sunset', className: s.wide },
  { file: 'hh-001.jpg', alt: 'Traditional seating laid out at camp' },
  { file: 'hh-040.jpg', alt: 'Rappelling during a team building activity' },
  { file: 'hh-028.jpg', alt: 'Corporate conference audience in a tent' },
  { file: 'hh-022.jpg', alt: 'Bonfire at night camp' },
  { file: 'hh-007.jpg', alt: 'Trekking tents' },
  { file: 'hh-019.jpg', alt: 'Event dining tent' },
  { file: 'hh-025.jpg', alt: 'Live band performing at an evening event', className: s.span2 },
];

const PLANNING = [
  { href: '/plan-your-trip', title: 'Find your trip', text: 'Four quick questions about your interests, time and pace — and the programs that fit.', cta: 'Start the trip finder' },
  { href: '/travel-guide', title: 'Pakistan travel guide', text: 'When to visit each region, realistic travel times, safety, visas, altitude and costs.', cta: 'Know before you go' },
  { href: '/compare', title: 'Compare destinations', text: 'Hunza or Skardu? Lahore or Peshawar? See two places side by side.', cta: 'Compare' },
  { href: '/faq', title: 'Questions answered', text: 'Flights, payments, accommodation, emergencies — searchable by topic.', cta: 'Read the FAQ' },
];

const SUMMER = ['Kaghan Naran', 'Gilgit', 'Hunza', 'Fairy Meadows', 'Skardu', 'Deosai Plains', 'Chitral Kalash', 'Shandur', 'K2', 'Nanga Parbat Base Camp'];
const WINTER = ['Cholistan Desert', 'Mohenjodaro', 'Wildlife Safaris', 'Cultural Festivals'];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className={s.hero} id="home" style={{ '--hero-img': `url('${img('hh-hero-glacier-camp.jpg')}')` } as CSSProperties}>
        <div className="container">
          <span className="eyebrow">Tours · Treks · Expeditions · Corporate Events</span>
          <h1>Discover Pakistan, from the <em>Karakoram</em> to the Cholistan desert</h1>
          <p>Himalayan Holidays specializes in two types of services in unique locations in Pakistan — corporate events for businesses, and mountaineering expeditions, tours and treks for holidays.</p>
          <div className={s.heroActions}>
            <Link href="/plan-your-trip" className="btn btn-gold">Plan Your Trip →</Link>
            <a href="#regions" className="btn btn-ghost">Explore Regions</a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={s.stats}>
        <div className={`container ${s.statsGrid}`}>
          <div className={s.stat}><strong>1999</strong><span>Started with 5 tents and one jeep</span></div>
          <div className={s.stat}><strong>2 – 1200</strong><span>Guests — from private treks to large events</span></div>
          <div className={s.stat}><strong>5</strong><span>Regions of Pakistan covered</span></div>
          <div className={s.stat}><strong>11+</strong><span>International tourist expos attended</span></div>
        </div>
      </section>

      {/* Services */}
      <section id="services">
        <div className="container">
          <div className="center">
            <span className="eyebrow">What We Do</span>
            <h2 className="title">Two specialities, one personal touch</h2>
            <p className="lead">Whether it is for a corporate event or for a holiday excursion, we will work with you to develop a package that is best suited to your needs, interests and budget.</p>
          </div>
          <div className={s.servicesGrid}>
            <article className={s.service}>
              <Image src={img('hh-040.jpg')} alt="Participant rappelling during an outdoor team building activity" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
              <div className={s.serviceBody}>
                <h3>Corporate Events</h3>
                <p>Team building retreats and outdoor sales conferences for large national and multinational corporations — in luxury tents for up to 1200 people.</p>
                <ul className="dash-list">
                  <li>Team building retreats</li>
                  <li>Outdoor sales conferences</li>
                  <li>Outdoor shoots for advertising, film productions and documentaries</li>
                </ul>
                <Link className={s.serviceLink} href="/corporate-events">Corporate events →</Link>
              </div>
            </article>
            <article className={s.service}>
              <Image src={img('hh-007.jpg')} alt="Trekking tents pitched at a mountain camp" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
              <div className={s.serviceBody}>
                <h3>Tours, Treks &amp; Expeditions</h3>
                <p>Unique trekking excursions to remote areas of Pakistan for as few as 2 people, plus mountaineering expeditions to the northern areas.</p>
                <ul className="dash-list">
                  <li>Trekking &amp; mountaineering — K2, Nanga Parbat base camp</li>
                  <li>Jeep and camel safaris</li>
                  <li>Cultural and historical tours</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="tint" id="regions">
        <div className="container">
          <div className="center">
            <span className="eyebrow">About Pakistan</span>
            <h2 className="title">Explore by region</h2>
            <p className="lead">Five regions, each with its own landscapes, history and culture. Pick one to see its destinations.</p>
          </div>
          <RegionTabs />
          <PhotoCredits files={REGIONS.map(r => r.image)} />
        </div>
      </section>

      {/* Planning tools */}
      <section id="plan">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Start Planning</span>
            <h2 className="title">Everything you need to choose with confidence</h2>
            <p className="lead">Honest, practical answers before you book — and help from our team whenever you want it.</p>
          </div>
          <div className={s.planGrid}>
            {PLANNING.map(p => (
              <Link key={p.href} href={p.href} className={s.planCard}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span>{p.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about">
        <div className={`container ${s.aboutGrid}`}>
          <div className={s.aboutMedia}>
            <Image src={img('hh-002.jpg')} alt="Himalayan Holidays luxury event tents set in the hills" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
            <Image className={s.small} src={img('hh-019.jpg')} alt="Dinner setup inside an event tent" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 50vw, 25vw" />
          </div>
          <div className={s.aboutCopy}>
            <span className="eyebrow">History of Himalayan Holidays</span>
            <h2 className="title">From five tents and one jeep to Pakistan’s leading tour operator</h2>
            <p>From a 5 tent, one jeep beginning in 1999, Himalayan Holidays (Pvt) Ltd has become Pakistan’s leading tour operator. The services we provide range from organizing a unique trekking excursion to remote areas of Pakistan for as little as 2 people to undertaking an outdoor corporate event that can accommodate 1200 people in luxury tents.</p>
            <p>Himalayan Holidays has made its mark as a highly innovative, flexible, market-led operation, which has never lost its personal touch and approach. The company offers quality events and tours, value for money, and holidays to a broad and unique range of destinations within Pakistan.</p>
            <div className="quote">An ability to adapt to changing trends and a simple yet effective business philosophy is at the heart of our ideology.</div>
            <p style={{ marginTop: 28 }}><Link className="btn btn-teal" href="/company-profile">Company Profile →</Link></p>
          </div>
        </div>
      </section>

      {/* Seasons */}
      <section className="dark">
        <div className="container">
          <div className="center">
            <span className="eyebrow">When to Travel</span>
            <h2 className="title">A destination for every season</h2>
            <p className="lead">Since 1999, we have been organizing tours and treks to the beautiful northern areas of Pakistan as well as other destinations.</p>
            <p style={{ marginTop: 20 }}><Link className={s.seasonLink} href="/travel-guide/when-to-visit">See the month-by-month guide →</Link></p>
          </div>
          <div className={s.seasonGrid}>
            <div className={s.season}>
              <span className={s.when}>Summer</span>
              <h3>The Northern Areas</h3>
              <div className="chips">{SUMMER.map(p => <span key={p}>{p}</span>)}</div>
            </div>
            <div className={s.season}>
              <span className={s.when}>Winter</span>
              <h3>Deserts, history &amp; festivals</h3>
              <div className="chips">{WINTER.map(p => <span key={p}>{p}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Photo Gallery</span>
            <h2 className="title">Moments from our camps &amp; events</h2>
          </div>
          <PhotoGrid photos={HOME_PHOTOS} className={s.galleryGrid} />
        </div>
      </section>

      {/* Award */}
      <AwardSection more />

      {/* Client reviews */}
      <Testimonials />

      {/* Expos */}
      <section className={`tint ${s.expos}`}>
        <div className="container center">
          <span className="eyebrow">International Tourist Expos</span>
          <h2 className="title">Trusted by travellers worldwide</h2>
          <p className="lead">We have participated in all major tourist expos and built strong alliances with expedition and safari operators in southern and eastern Africa and Central Asia.</p>
          <div className="expo-list">{EXPOS.map(e => <span key={e}>{e}</span>)}</div>
        </div>
      </section>

      <Cta id="contact" />
    </>
  );
}
