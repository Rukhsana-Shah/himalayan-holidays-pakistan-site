import Link from 'next/link';
import GuidePage, { guideMetadata } from '@/components/TravelGuide';
import s from '@/components/TravelGuide.module.css';

const SLUG = 'altitude-and-packing';
export const metadata = guideMetadata(SLUG);

const GRADES = [
  ['Easy', 'Gentle trails and meadows, generally below about 4,100 m. Fine for anyone who walks regularly.', 'Gujar Trails, Rupal Face, Deosai & Fairy Meadows'],
  ['Moderate', 'Hikes of 4 – 5 hours a day on rougher ground, camping up to about 4,500 m. Some trekking experience helps.', 'Rakaposhi Base Camp, Upper Hunza, Wakhan'],
  ['Strenuous', 'Long days on glaciers and moraine, high passes and camps above 5,000 m, for several weeks. You need to be fit and trained.', 'K-2 Base Camp, Circling Nanga Parbat, Shimshal'],
];

export default function AltitudeAndPacking() {
  return (
    <GuidePage slug={SLUG} heading={<>How hard is it, and <em>what should I bring?</em></>}>
      <section>
        <div className="container">
          <span className="eyebrow">Trek Grades</span>
          <h2 className="title">Choose a trip that matches the walking you already do</h2>
          <p className="lead">Every trek on this site is graded. A trip that suits your fitness is one you will enjoy far more.</p>
          <div className={s.grades}>
            {GRADES.map(([grade, text, examples]) => (
              <div key={grade} className="card">
                <h3>{grade}</h3>
                <p>{text}</p>
                <p className={s.examples}>For example: {examples}</p>
              </div>
            ))}
          </div>
          <p className={s.mt}>City, cultural and valley sightseeing tours involve little more than short walks — ideal if you would rather not trek. <Link className={s.ext} href="/plan-your-trip">Find a trip at your pace</Link></p>
        </div>
      </section>

      <section className="tint">
        <div className="container">
          <div className={s.cards}>
            <div className="card">
              <h3>Altitude</h3>
              <p>Above about 2,500 m the body needs time to adjust. Our treks climb slowly to allow for acclimatization, and guides watch for the signs of acute mountain sickness — headache, nausea, poor sleep, breathlessness.</p>
              <p>The only cure is to descend, and your guide may ask you to go down if symptoms persist. Talk to your doctor before a high trek if you have a heart, lung or other chronic condition.</p>
            </div>
            <div className="card">
              <h3>Getting fit</h3>
              <p>Treks are demanding: steep trails, rough moraine and long days with a daypack. If you are not already exercising regularly, start several months before you travel — walking with a loaded pack on hills is the best preparation.</p>
            </div>
            <div className="card">
              <h3>What to pack</h3>
              <p>Bring layers: days can be hot in the valleys and nights freezing at camp. On treks you need broken-in boots, a four-season sleeping bag, a 40 – 45 litre daypack, sunglasses with full UV protection, a headlamp and two water bottles.</p>
              <p>Our full <Link href="/programs/trip-organization">packing list</Link> covers the rest.</p>
            </div>
            <div className="card">
              <h3>Staying in touch</h3>
              <p>Mobile signal is good in towns but patchy or absent on trek, so let family know when to expect to hear from you. Electricity is 220 V — bring a power bank and spare batteries for the mountains.</p>
            </div>
          </div>
        </div>
      </section>
    </GuidePage>
  );
}
