import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import { IMG_H, IMG_W, SERVICE_GROUPS, enquiryHref, img } from '@/lib/data';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Services provided during tours and expeditions in Pakistan — airport assistance, transport, permits, camping gear, local guides, helicopter rescue and film permits.',
};

export default function Services() {
  return (
    <>
      <PageHero
        image="hh-006.jpg"
        eyebrow="Services"
        title={<>Everything taken care of, <em>from arrival to summit</em></>}
        intro="The services we provide during tours and expeditions — so you can focus on the journey."
        crumbs={[{ label: 'Services' }]}
      />

      <section className="tint">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Tours &amp; Expeditions</span>
            <h2 className="title">Services provided on every trip</h2>
            <p className="lead">Mix and match what you need — for a small trekking party or a large expedition team.</p>
          </div>
          <div className={s.grid}>
            {SERVICE_GROUPS.map(g => (
              <article className={s.svc} key={g.name}>
                <Image src={img(g.image)} alt={g.alt} width={IMG_W} height={IMG_H} sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <div className={s.body}>
                  <h3>{g.name}</h3>
                  <ul className="dash-list">{g.items.map(i => <li key={i}>{i}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container split">
          <Image src={img('hh-025.jpg')} alt="Live band performing at an evening corporate event" width={IMG_W} height={IMG_H} sizes="(max-width: 900px) 100vw, 50vw" />
          <div>
            <span className="eyebrow">Corporate Events</span>
            <h2 className="title">Outdoor events for up to 1200 guests</h2>
            <p>For large national and multinational corporations, we stage events in luxury tents in unique locations across Pakistan.</p>
            <ul className={`dash-list ${s.corpList}`}>
              <li>Team building retreats</li>
              <li>Outdoor sales conferences</li>
              <li>Outdoor shoots for advertising, film productions and documentaries</li>
            </ul>
            <Link className="btn btn-teal" href={enquiryHref('Corporate Event')}>Plan an Event →</Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
