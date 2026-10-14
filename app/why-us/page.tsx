import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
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

// What we actually do on the ground — keep to arrangements we can stand behind
const CARE = [
  {
    title: 'Ground operations, end to end',
    text: 'We meet you at the airport and arrange hotels, meals and transport throughout — cars and coaches on the main roads, four-wheel-drive jeeps in the mountains — along with permits, local guides and camping equipment.',
    link: { href: '/services', label: 'Everything we arrange' },
  },
  {
    title: 'A team that travels with you',
    text: 'Local guides stay with you for the whole tour. Treks are led by experienced Himalayan Holidays mountain guides with first-aid training, supported by a cook, kitchen crew and porters, after a full briefing in Rawalpindi.',
    link: { href: '/programs/trip-organization', label: 'A day on trek' },
  },
  {
    title: 'When plans have to change',
    text: 'Mountain flights are grounded by bad weather and roads close after landslides or snow. If a flight north is cancelled on one of our treks we continue by road, and for emergencies we arrange medical treatment, evacuation and helicopter rescue.',
    link: { href: '/travel-guide/transport', label: 'Flights and travel times' },
  },
  {
    title: 'Travelling responsibly',
    text: 'We follow Leave No Trace principles in camp, hunt wildlife with cameras only, and run environmental education programs for schools and families.',
    link: { href: '/programs/environmental-education', label: 'Environmental education' },
  },
];

const REACH = ['China', 'Uzbekistan', 'Turkmenistan', 'Iran', 'Afghanistan', 'Sri Lanka', 'India', 'Nepal', 'Maldives', 'Dubai', 'South Africa', 'Kenya', 'Botswana', 'Tanzania', 'Mozambique'];

const TRACK_RECORD = [
  { years: '1989 – 91', title: 'German Trango Tower Expedition', text: 'Liaison and logistics for the expedition to Trango Tower in the Karakoram.' },
  { years: '1989 – 91', title: 'Korean Nanga Parbat Expedition', text: 'Liaison and logistical support on Nanga Parbat.' },
  { years: '1992 – 99', title: 'Himalaya & Karakoram expeditions', text: 'Four to six expeditions a year on average.' },
  { years: '1993', title: 'Takla Makan Desert Expedition, China', text: 'Liaison and logistical services in the Takla Makan desert.' },
  { years: '1993', title: 'National Geographic — Karakoram Range', text: 'Exploring the Batura, Baltoro, Hispar and Biafo glaciers.' },
  { years: '1996', title: 'Cricket World Cup', text: 'Liaison and logistics for the Pakistan cricket team during the World Cup in India and Pakistan.' },
  { years: '1998', title: 'Mongolia to Karachi off-road rally', text: 'Logistics for an off-road car rally led by a two-time Paris–Dakar winner.' },
  { years: '1998', title: 'South African cricket tour', text: 'Liaison and logistics for the South African team’s tour of Pakistan — and for the Pakistan team on its tour of Australia.' },
  { years: '2000', title: 'Nanga Parbat with Reinhold Messner', text: 'Liaison and logistics for the legendary mountaineer’s expedition.' },
  { years: '2001 – 02', title: 'Afghanistan coverage', text: 'Guidance and logistics for Italian and German television crews and journalists covering Afghanistan after September 11th.' },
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
        <div className="container">
          <div className="center">
            <span className="eyebrow">How We Look After You</span>
            <h2 className="title">What happens behind every trip</h2>
            <p className="lead">The practical side of travelling with us — who looks after you, and what we do when things do not go to plan.</p>
          </div>
          <div className={s.care}>
            {CARE.map(c => (
              <div className="card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <Link href={c.link.href} className={s.careLink}>{c.link.label} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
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
