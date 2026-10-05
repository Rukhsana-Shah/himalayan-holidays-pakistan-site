import Image from 'next/image';
import Link from 'next/link';
import s from './AwardSection.module.css';

/** The 2011 World Responsible Tourism Award — on the home page and Company Profile. */
export default function AwardSection({ more = false }: { more?: boolean }) {
  return (
    <section className={`dark ${s.award}`} id="award">
      <div className={`container ${s.awardGrid}`}>
        <figure className={s.photo}>
          <Image src="/images/awards/responsible-tourism-award-2011.jpg" alt="Najeeb Ahmad Khan holding the Responsible Tourism Award on stage at World Travel Market, London" width={500} height={333} sizes="(max-width: 900px) 100vw, 500px" />
          <figcaption>Najeeb Ahmad Khan receives the award at World Travel Market, London</figcaption>
        </figure>
        <div>
          <span className="eyebrow">Awards</span>
          <h2 className="title">World Responsible Tourism Award 2011</h2>
          <p className={s.winner}>Winner — <b>Best in a Mountain Environment</b></p>
          <p>Himalayan Holidays (Pvt) Ltd won the Virgin Holidays Responsible Tourism Award 2011, presented every year at World Travel Market in London. The mountain environment category drew 1,200 entries from 51 countries.</p>
          <p>The judging runs for a year, with a panel of leading tourism professionals from around the world. The award goes to individuals and organizations for their commitment to the environment, wildlife and culture, ethical practice, and the benefit their work brings to the communities they work with.</p>
          <div className={s.awardFacts}>
            <span><b>1,200</b>entries</span>
            <span><b>51</b>countries</span>
            <span><b>2011</b>WTM London</span>
          </div>
          {more && <Link className={`btn btn-gold ${s.more}`} href="/company-profile#award">About Himalayan Holidays →</Link>}
        </div>
        <Image className={s.tag} src="/images/awards/responsible-tourism-awards-tag.jpg" alt="Virgin Holidays Responsible Tourism Awards 2011 — organised by responsibletravel.com; partners Metro newspaper, World Travel Market and Geographical" width={146} height={298} />
      </div>
    </section>
  );
}
