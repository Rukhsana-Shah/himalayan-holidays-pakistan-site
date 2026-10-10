import Link from 'next/link';
import GuidePage, { guideMetadata } from '@/components/TravelGuide';
import s from '@/components/TravelGuide.module.css';

const SLUG = 'visas-and-arrival';
export const metadata = guideMetadata(SLUG);

export default function VisasAndArrival() {
  return (
    <GuidePage slug={SLUG} heading={<>Flights, visas <em>and arrival</em></>}>
      <section>
        <div className="container">
          <span className="eyebrow">Getting Here</span>
          <h2 className="title">From your visa to your first night in Pakistan</h2>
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
              <h3>International flights</h3>
              <p>International flights arrive at Islamabad, Lahore and Karachi. Most of our trips start in Islamabad, the closest gateway to the north. Overland, the Khunjerab Pass links Pakistan with China in summer. More in <Link href="/about-pakistan#getting-here">About Pakistan</Link>.</p>
            </div>
            <div className="card">
              <h3>Arrival and pick-up</h3>
              <p>We can meet you at Islamabad airport and take you to your hotel — see <Link href="/programs/vip-airport-meet-greet">airport meet &amp; greet</Link>.</p>
              <p>Arrive at least a day before any onward flight north, so a delayed international arrival does not cost you the connection — and keep a spare day at the end in case northern flights are grounded by weather.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="container">
          <div className={s.cols}>
            <div>
              <span className="eyebrow">Domestic Flights</span>
              <h2 className="title">Plan for weather on the way north</h2>
              <p>Flights to Gilgit and Skardu save a long drive but only operate in clear weather, and cancellations are common. On our treks a grounded flight means we continue by road instead, which takes longer — so leave room in your plans for a delay.</p>
            </div>
            <div className="card">
              <h3>Typical times</h3>
              <ul className="dash-list">
                <li>Islamabad → Gilgit or Skardu: about 1 hour by air</li>
                <li>Islamabad → Gilgit: usually two days by road</li>
                <li>Peshawar → Chitral: about 50 minutes by air</li>
              </ul>
              <p className={s.mt}><Link href="/travel-guide/transport">All travel times</Link></p>
            </div>
          </div>
        </div>
      </section>
    </GuidePage>
  );
}
