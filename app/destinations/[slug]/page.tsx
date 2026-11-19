import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import FactBar from '@/components/FactBar';
import MobileEnquireBar from '@/components/MobileEnquireBar';
import PageHero from '@/components/PageHero';
import TripPhotos from '@/components/TripPhotos';
import { PROGRAMS, findRegion, programHref } from '@/lib/data';
import { DESTINATION_GUIDES, combinesWith, whenToGo } from '@/lib/destinationGuides';
import { DESTINATIONS, destinationsIn, findDestination } from '@/lib/destinations';
import s from './page.module.css';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return DESTINATIONS.map(d => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const d = findDestination((await params).slug);
  if (!d) return {};
  return { title: `${d.name}, ${findRegion(d.region).name}`, description: d.summary };
}

export default async function DestinationPage({ params }: { params: Promise<Params> }) {
  const d = findDestination((await params).slug);
  if (!d) notFound();

  const region = findRegion(d.region);
  const siblings = destinationsIn(d.region);
  const idx = DESTINATIONS.indexOf(d);
  const prev = DESTINATIONS[idx - 1];
  const next = DESTINATIONS[idx + 1];
  const programs = PROGRAMS.filter(p => d.programs?.includes(p.name));
  const detailed = d.highlights?.filter(h => h.text) ?? [];
  const named = d.highlights?.filter(h => !h.text) ?? [];
  const guide = DESTINATION_GUIDES[d.slug];
  const combine = combinesWith(d.slug);
  const season = whenToGo(d);

  return (
    <>
      <PageHero
        image={d.image ?? region.image}
        eyebrow={region.name}
        title={d.name}
        intro={d.summary}
        crumbs={[{ label: 'Destinations', href: '/destinations' }, { label: region.name, href: `/destinations#${region.key}` }, { label: d.name }]}
      />

      {d.facts && <FactBar facts={d.facts} />}

      <section>
        <div className={`container ${s.layout}`}>
          <article className={s.article}>
            <span className="eyebrow">About {d.name}</span>
            <div className={s.intro}>{d.intro.map(p => <p key={p.slice(0, 40)}>{p}</p>)}</div>

            {guide && (
              <div className={s.decide}>
                <h2 className={s.h2}>Is {d.name} right for you?</h2>
                <dl className={s.decideGrid}>
                  <div><dt>Suggested time</dt><dd>{guide.duration}</dd></div>
                  <div><dt>Activity level</dt><dd>{guide.activity}</dd></div>
                  <div><dt>Best for</dt><dd>{guide.bestFor}</dd></div>
                  {season && <div><dt>When to go</dt><dd>{season}</dd></div>}
                </dl>
                {combine.length > 0 && (
                  <p className={s.combine}>
                    <b>Combines well with</b>
                    {combine.map(c => <Link key={c.slug} href={`/destinations/${c.slug}`}>{c.name}</Link>)}
                  </p>
                )}
                <Link className={s.compareLink} href={`/compare?a=${d.slug}${combine[0] ? `&b=${combine[0].slug}` : ''}`}>
                  Compare {d.name} with another destination →
                </Link>
              </div>
            )}

            {detailed.length > 0 && (
              <>
                <h2 className={s.h2}>Places to see</h2>
                <div className={s.highlights}>
                  {detailed.map((h, i) => (
                    <div key={h.title} className={s.highlight}>
                      <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
                      <h3>{h.title}</h3>
                      <p>{h.text}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {named.length > 0 && (
              <>
                <h2 className={s.h2}>{detailed.length ? 'Also worth a visit' : 'Places to see'}</h2>
                <ul className={s.named}>{named.map(h => <li key={h.title}>{h.title}</li>)}</ul>
              </>
            )}

            {d.info && (
              <>
                <h2 className={s.h2}>Good to know</h2>
                <dl className={s.info}>
                  {d.info.map(x => <div key={x.title}><dt>{x.title}</dt><dd>{x.text}</dd></div>)}
                </dl>
              </>
            )}

            {d.gallery && (
              <>
                <h2 className={s.h2}>From our trips</h2>
                <TripPhotos photos={d.gallery} />
              </>
            )}

            {d.photo && (
              <p className={s.credit}>
                Header photo: {d.photo.caption} — <a href={d.photo.source} target="_blank" rel="noopener">{d.photo.author}</a>, {d.photo.license}, via Wikimedia Commons
              </p>
            )}
          </article>

          <aside className={s.aside}>
            <div className="card">
              <h3>Plan a trip to {d.name}</h3>
              <p>We build tours around your dates, interests and budget — with transport, stays, guides and permits taken care of.</p>
              <Link className="btn btn-gold" href={`/contact?destination=${encodeURIComponent(d.name)}`}>Enquire Now →</Link>
            </div>

            {programs.length > 0 && (
              <div className="card">
                <h4>Related programs</h4>
                <ul className={s.links}>
                  {programs.map(p => {
                    const { href, external } = programHref(p);
                    return (
                      <li key={p.name}>
                        {external
                          ? <a href={href} target="_blank" rel="noopener">{p.name}</a>
                          : <Link href={href}>{p.name}</Link>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <div className="card">
              <h4>More in {region.name}</h4>
              <ul className={s.links}>
                {siblings.map(x => (
                  <li key={x.slug}>
                    {x.slug === d.slug
                      ? <span aria-current="page">{x.name}</span>
                      : <Link href={`/destinations/${x.slug}`}>{x.name}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <nav className={`tint ${s.pager}`} aria-label="More destinations">
        <div className="container">
          {prev ? (
            <Link href={`/destinations/${prev.slug}`}><small>← Previous</small><b>{prev.name}</b></Link>
          ) : <span />}
          <Link href="/destinations" className={s.all}>All destinations</Link>
          {next ? (
            <Link href={`/destinations/${next.slug}`} className={s.next}><small>Next →</small><b>{next.name}</b></Link>
          ) : <span />}
        </div>
      </nav>

      <Cta />
      <MobileEnquireBar href={`/contact?destination=${encodeURIComponent(d.name)}`} label={`Plan a Trip to ${d.name} →`} />
    </>
  );
}
