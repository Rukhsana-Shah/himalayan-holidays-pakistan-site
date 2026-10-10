import Link from 'next/link';
import GuidePage, { guideMetadata } from '@/components/TravelGuide';
import s from '@/components/TravelGuide.module.css';

const SLUG = 'transport';
export const metadata = guideMetadata(SLUG);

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

export default function Transport() {
  return (
    <GuidePage slug={SLUG} heading={<>Distances look short — <em>mountain roads are slow</em></>}>
      <section>
        <div className="container">
          <span className="eyebrow">Typical Travel Times</span>
          <h2 className="title">How long journeys really take</h2>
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
        </div>
      </section>

      <section className="tint">
        <div className="container">
          <div className={s.cards}>
            <div className="card">
              <h3>Flights to the north</h3>
              <p>The flights to Gilgit and Skardu are some of the most spectacular anywhere, but they only fly in clear weather. If a flight is grounded on one of our treks, we continue by road instead.</p>
              <p>Keep a spare day at the end of a northern trip before your international flight home.</p>
            </div>
            <div className="card">
              <h3>Vehicles</h3>
              <p>Cars, vans and coaches on the motorways and main roads; four-wheel-drive jeeps on mountain tracks such as the road to Askoli for K-2, Fairy Meadows or Deosai. See our <Link href="/services">services</Link> for everything we arrange.</p>
            </div>
            <div className="card">
              <h3>The Karakoram Highway</h3>
              <p>The main road north runs 805 km from Havelian, near Islamabad, to the Chinese border at the Khunjerab Pass. It is open all year as far as Hunza, but the Khunjerab Pass is closed to travellers in winter.</p>
              <p><Link href="/destinations/karakoram-highway">About the Karakoram Highway</Link></p>
            </div>
            <div className="card">
              <h3>Rail and other options</h3>
              <p>Pakistan’s railway connects Karachi, Lahore, Rawalpindi, Peshawar and Quetta, and domestic flights link the major cities. More in <Link href="/about-pakistan#getting-around">About Pakistan</Link>.</p>
            </div>
          </div>
        </div>
      </section>
    </GuidePage>
  );
}
