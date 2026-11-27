import s from './Testimonials.module.css';

type Review = {
  quote: string;
  name: string;
  from: string;
  trip: string;
  rating: number;
};

/**
 * Real client reviews only: quotes guests actually gave, used with their permission.
 * The section stays hidden until at least one review is added here.
 */
const REVIEWS: Review[] = [];

function Stars({ rating }: { rating: number }) {
  return (
    <span className={s.stars} role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} aria-hidden="true" className={i <= rating ? s.on : s.off}>★</span>
      ))}
    </span>
  );
}

export default function Testimonials() {
  if (REVIEWS.length === 0) return null;

  return (
    <section className={s.reviews} id="reviews">
      <div className="container">
        <div className="center">
          <span className="eyebrow">Client Reviews</span>
          <h2 className="title">What our travellers say</h2>
          <p className="lead">From private treks for two to corporate events for hundreds — in our guests’ own words.</p>
        </div>
        <div className={s.grid}>
          {REVIEWS.map(r => (
            <figure key={r.name} className={s.card}>
              <Stars rating={r.rating} />
              <blockquote>“{r.quote}”</blockquote>
              <figcaption>
                <span className={s.avatar} aria-hidden="true">{r.name.charAt(0)}</span>
                <span>
                  <b>{r.name}</b>
                  <small>{r.from} · {r.trip}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
