import Link from 'next/link';
import GuidePage, { guideMetadata } from '@/components/TravelGuide';
import s from '@/components/TravelGuide.module.css';

const SLUG = 'trip-costs';
export const metadata = guideMetadata(SLUG);

const PRICE_FACTORS = [
  'Group size — costs for vehicles, guides and cooks are shared, so per-person prices fall as groups grow',
  'Season — summer is the busy season in the north',
  'Hotel standard, from simple guesthouses to the best available in each town',
  'Flights or road — flying north saves days but depends on the weather',
  'Vehicle type — cars and coaches on main roads, four-wheel-drive jeeps beyond',
  'Permits, porters, camping crew and equipment on treks and expeditions',
  'Number of days, and whether you are travelling privately or as part of a group',
];

export default function TripCosts() {
  return (
    <GuidePage slug={SLUG} heading={<>Trip costs and <em>what’s included</em></>}>
      <section>
        <div className="container">
          <span className="eyebrow">Pricing</span>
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

      <section className="tint">
        <div className="container">
          <div className={s.cards}>
            <div className="card">
              <h3>Typically included</h3>
              <p>Depending on the program: airport meet and assist, hotels, transport, local guides and permits — and on treks, the camping crew, tents and equipment, porters and three meals a day.</p>
              <p><Link href="/programs">Browse programs</Link></p>
            </div>
            <div className="card">
              <h3>Questions to ask</h3>
              <ul className="dash-list">
                <li>Is there a single-room supplement?</li>
                <li>Which meals are included in towns?</li>
                <li>What happens if a domestic flight is cancelled?</li>
                <li>How much is the deposit, and when is the balance due?</li>
                <li>What are the cancellation and refund terms?</li>
              </ul>
              <p className={s.mt}><Link href="/faq">More answers in the FAQ</Link></p>
            </div>
          </div>
        </div>
      </section>
    </GuidePage>
  );
}
