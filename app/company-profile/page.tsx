import type { Metadata } from 'next';
import Image from 'next/image';
import AwardSection from '@/components/AwardSection';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import TripPhotos from '@/components/TripPhotos';
import { EXPOS, IMG_H, IMG_W, img } from '@/lib/data';
import { ATTABAD, KKH_RIDE, TEAM } from '@/lib/tripPhotos';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Company Profile',
  description: 'Company profile of Himalayan Holidays (Pvt) Ltd — history since 1999, scope of business in corporate events and holiday tours, and international tourist expos.',
};

const SCOPE = [
  { title: 'Corporate', items: ['Team building retreats', 'Outdoor sales conferences for national and multinational corporations', 'Outdoor shoots for advertising, film and documentaries'] },
  { title: 'Summer holidays', items: ['Kaghan Naran, Gilgit & Hunza', 'Fairy Meadows, Skardu & Deosai Plains', 'Chitral Kalash & Shandur', 'K2 & Nanga Parbat base camps'] },
  { title: 'Winter holidays', items: ['Cholistan desert', 'The archaeological site of Moenjodaro', 'Wildlife safaris', 'Cultural festivals'] },
];

export default function CompanyProfile() {
  return (
    <>
      <PageHero
        image="hh-002.jpg"
        eyebrow="Company Profile"
        title={<>Himalayan Holidays <em>(Pvt) Ltd</em></>}
        intro="A highly innovative, flexible, market-led operation that has never lost its personal touch and approach."
        crumbs={[{ label: 'Company Profile' }]}
      />

      <section>
        <div className="container split">
          <Image src={img('hh-019.jpg')} alt="Dinner setup inside an event tent" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
          <div>
            <span className="eyebrow">History of Himalayan Holidays</span>
            <h2 className="title">From five tents and one jeep</h2>
            <p>From a 5 tent, one jeep beginning in 1999, Himalayan Holidays (Pvt) Ltd has become Pakistan’s leading tour operator. The services we provide range from organizing a unique trekking excursion to remote areas of Pakistan for as few as 2 people, to an outdoor corporate event accommodating 1200 people in luxury tents.</p>
            <p>The company offers quality events and tours, value for money, and holidays to a broad and unique range of destinations within Pakistan.</p>
            <div className="quote">An ability to adapt to changing trends and a simple yet effective business philosophy is at the heart of our ideology.</div>
          </div>
        </div>
      </section>

      <AwardSection />

      <section className="tint">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Scope of Business</span>
            <h2 className="title">Corporate events &amp; holidays</h2>
            <p className="lead">Whether it is for a corporate event or a holiday excursion, we work with you to develop a package best suited to your needs, interests and budget.</p>
          </div>
          <div className={s.scope}>
            {SCOPE.map(g => (
              <div className="card" key={g.title}>
                <h3>{g.title}</h3>
                <ul className="dash-list">{g.items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="center">
            <span className="eyebrow">On the Road</span>
            <h2 className="title">Our team and guests</h2>
            <p className="lead">Our guides and guests on the Karakoram Highway, at the Khunjerab Pass and Attabad Lake, and in the Kaghan valley.</p>
          </div>
          <TripPhotos photos={[...TEAM, KKH_RIDE[2], ATTABAD[0]]} />
        </div>
      </section>

      <section className="tint">
        <div className="container center">
          <span className="eyebrow">International Tourist Expos</span>
          <h2 className="title">A worldwide network</h2>
          <p className="lead">We have participated in all major tourist expos and built strong alliances with expedition and safari operators in southern and eastern Africa and Central Asia, serving an international client base.</p>
          <div className="expo-list">{EXPOS.map(e => <span key={e}>{e}</span>)}</div>
        </div>
      </section>

      <Cta />
    </>
  );
}
