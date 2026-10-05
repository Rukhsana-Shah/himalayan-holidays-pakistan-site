import type { Metadata } from 'next';
import Link from 'next/link';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import PhotoCredits from '@/components/PhotoCredits';
import { REGIONS, img } from '@/lib/data';
import { DESTINATIONS, destinationsIn } from '@/lib/destinations';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Destinations',
  description: 'Travel guides to 30 destinations across Pakistan — Skardu, Hunza, Gilgit, Kaghan, Peshawar, Swat, Chitral, Lahore, Multan, Karachi, Moenjodaro, Quetta, Ziarat and more.',
};

export default function Destinations() {
  return (
    <>
      <PageHero
        image="hh-005.jpg"
        eyebrow="Destinations"
        title={<>{DESTINATIONS.length} places to discover, <em>across five regions</em></>}
        intro="From the peaks of the Karakoram to the Makran coast — history, sights and practical tips for every destination we travel to."
        crumbs={[{ label: 'Destinations' }]}
      />

      <div className={s.jumpBar}>
        <nav className="container pills" aria-label="Regions">
          {REGIONS.map(r => <a key={r.key} className="pill" href={`#${r.key}`}>{r.name}</a>)}
        </nav>
      </div>

      {REGIONS.map((r, i) => (
        <section key={r.key} id={r.key} className={i % 2 ? 'tint' : undefined}>
          <div className="container">
            <div className={s.regionHead} style={{ '--bg': `url('${img(r.image)}')` } as React.CSSProperties}>
              <div>
                <span className="eyebrow">Region {i + 1} of {REGIONS.length}</span>
                <h2>{r.name}</h2>
                <p>{r.tagline}</p>
              </div>
            </div>
            <p className={s.regionIntro}>{r.intro}</p>
            <div className={s.grid}>
              {destinationsIn(r.key).map(d => (
                <Link key={d.slug} href={`/destinations/${d.slug}`} className={s.card} style={{ '--bg': `url('${img(d.image ?? r.image)}')` } as React.CSSProperties}>
                  <h3>{d.name}</h3>
                  <p>{d.summary}</p>
                  <span className={s.more}>Explore →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <div className="container">
        <PhotoCredits files={DESTINATIONS.map(d => d.image ?? '')} />
      </div>

      <Cta />
    </>
  );
}
