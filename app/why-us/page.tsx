import type { Metadata } from 'next';
import Image from 'next/image';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import { IMG_H, IMG_W, img } from '@/lib/data';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Why Us',
  description: 'Why travel with Himalayan Holidays — one of the leading tour operators in Pakistan for mountaineering, trekking, desert camel safaris and jeep safaris.',
};

const REASONS = [
  { title: 'Tailor-made packages', text: 'Choose the destinations, pace and activities you want — we handle the planning, permits and logistics.' },
  { title: 'Experience since 1999', text: 'From five tents and one jeep to Pakistan’s leading tour operator, supporting international expeditions along the way.' },
  { title: 'End-to-end support', text: 'Airport meet and assist, transport, camping gear, local guides, safety equipment and emergency evacuation.' },
];

const REACH = ['China', 'Uzbekistan', 'Turkmenistan', 'Iran', 'Afghanistan', 'Sri Lanka', 'India', 'Nepal', 'Maldives', 'Dubai', 'South Africa', 'Kenya', 'Botswana', 'Tanzania', 'Mozambique'];

const TRACK_RECORD = [
  { years: '1989 – 91', title: 'German Trango Tower Expedition', text: 'Logistics and ground support in the Karakoram.' },
  { years: '1993', title: 'National Geographic — Karakoram Range', text: 'Support for the exploration of the Karakoram range.' },
  { years: '1996 – 98', title: 'Off-road rallies & cricket tours', text: 'Logistics for off-road rallies and visiting cricket teams.' },
  { years: '2000', title: 'Nanga Parbat with Reinhold Messner', text: 'Expedition support for the legendary mountaineer.' },
  { years: '2001 – 02', title: 'Afghanistan documentaries', text: 'Ground support for documentary film crews.' },
];

export default function WhyUs() {
  return (
    <>
      <PageHero
        image="hh-040.jpg"
        eyebrow="Why Himalayan Holidays"
        title={<>You choose your ideal package — <em>we put it together</em> for you</>}
        intro="One of the leading tour operators in Pakistan, offering mountaineering, climbing, trekking, hiking, desert camel safaris and mountain jeep safaris."
        crumbs={[{ label: 'Why Us' }]}
      />

      <section>
        <div className="container">
          <div className="center">
            <span className="eyebrow">What Sets Us Apart</span>
            <h2 className="title">Personal, flexible and experienced</h2>
            <p className="lead">From a private trek for two to an outdoor event for 1200 guests, every program is built around your needs, interests and budget.</p>
          </div>
          <div className={s.reasons}>
            {REASONS.map((r, i) => (
              <div className="card" key={r.title}>
                <div className={s.num}>{String(i + 1).padStart(2, '0')}</div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="container split">
          <Image src={img('hh-007.jpg')} alt="Trekking tents pitched at a mountain camp" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
          <div>
            <span className="eyebrow">Beyond Pakistan</span>
            <h2 className="title">Adventures across Asia and Africa</h2>
            <p>Alongside our programs in Pakistan, we arrange tours, accommodation and transport in:</p>
            <div className={s.reach}>{REACH.map(c => <span key={c}>{c}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Track Record</span>
            <h2 className="title">Expeditions we have supported</h2>
          </div>
          <ol className={s.timeline}>
            {TRACK_RECORD.map(t => (
              <li key={t.title}>
                <span className={s.yr}>{t.years}</span>
                <div><h3>{t.title}</h3><p>{t.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Cta />
    </>
  );
}
