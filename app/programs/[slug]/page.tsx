import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import FactBar from '@/components/FactBar';
import MobileEnquireBar from '@/components/MobileEnquireBar';
import PageHero from '@/components/PageHero';
import PhotoCredits from '@/components/PhotoCredits';
import TripPhotos from '@/components/TripPhotos';
import { PROGRAMS, PROGRAM_DETAILS, enquiryHref, type ProgramCategory } from '@/lib/data';
import s from './page.module.css';

type Params = { slug: string };

// Only programs with a PROGRAM_DETAILS entry get a page; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return Object.keys(PROGRAM_DETAILS).map(slug => ({ slug }));
}

/** Tours and expeditions have their own landing pages; other programs go back to /programs */
const CATEGORY_CRUMBS: Partial<Record<ProgramCategory, { label: string; href: string }>> = {
  tour: { label: 'Tours', href: '/tours' },
  expedition: { label: 'Expeditions', href: '/expeditions' },
};

const lookup = (slug: string) => {
  const detail = PROGRAM_DETAILS[slug];
  const program = PROGRAMS.find(p => p.slug === slug);
  return detail && program ? { detail, program } : null;
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const found = lookup((await params).slug);
  if (!found) return {};
  return { title: found.program.name, description: found.detail.intro };
}

export default async function ProgramPage({ params }: { params: Promise<Params> }) {
  const found = lookup((await params).slug);
  if (!found) notFound();
  const { program, detail } = found;

  return (
    <>
      <PageHero
        image={detail.hero}
        eyebrow={detail.eyebrow}
        title={program.name}
        intro={detail.intro}
        crumbs={[CATEGORY_CRUMBS[program.category] ?? { label: 'Programs', href: '/programs' }, { label: program.name }]}
      />

      <FactBar facts={detail.facts} />

      <section>
        <div className={`container ${s.detail}`}>
          <div>
            <span className="eyebrow">Overview</span>
            <h2 className="title">{detail.overviewTitle}</h2>
            {detail.notice && (
              <aside className={s.notice}>
                <h3>{detail.notice.title}</h3>
                <p>{detail.notice.text}</p>
                {detail.notice.link && <Link href={detail.notice.link.href}>{detail.notice.link.label} →</Link>}
              </aside>
            )}
            <div className={s.prose}>{detail.overview.map(p => <p key={p.slice(0, 40)}>{p}</p>)}</div>

            {detail.sections?.map(sec => (
              <div key={sec.title} className={s.block}>
                <h2 className="title">{sec.title}</h2>
                <div className={s.prose}>{sec.text.map(p => <p key={p.slice(0, 40)}>{p}</p>)}</div>
              </div>
            ))}

            {detail.formats && (
              <div className={s.block}>
                <h2 className="title">{detail.formatsTitle ?? 'Course formats'}</h2>
                <div className={s.formats}>
                  {detail.formats.map(f => (
                    <div key={f.name} className={s.format}>
                      <span className={s.day}>{f.length}</span>
                      <h3>{f.name}</h3>
                      {f.text.map(p => <p key={p.slice(0, 40)}>{p}</p>)}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {detail.itinerary && (
              <div className={s.block}>
                <h2 className="title">Day-by-day itinerary</h2>
                <ol className={s.itin}>
                  {detail.itinerary.map(d => (
                    <li key={d.day}>
                      <span className={s.day}>{d.day}</span>
                      <div><h3>{d.title}</h3><p>{d.text}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {detail.closing && (
              <div className={s.block}>
                <h2 className="title">{detail.closing.title}</h2>
                <div className={s.prose}>{detail.closing.text.map(p => <p key={p.slice(0, 40)}>{p}</p>)}</div>
                {detail.closing.quote && <blockquote className="quote">“{detail.closing.quote}”</blockquote>}
              </div>
            )}

            {detail.gallery && (
              <div className={s.block}>
                <h2 className="title">From our trips</h2>
                <TripPhotos photos={detail.gallery} />
              </div>
            )}

            <PhotoCredits files={[detail.hero]} />
          </div>

          <aside className={`card ${s.aside}`}>
            <h3>{detail.servicesTitle}</h3>
            <ul className="dash-list">{detail.services.map(x => <li key={x}>{x}</li>)}</ul>
            <Link className="btn btn-gold" href={enquiryHref(program.name)}>Enquire About This {detail.noun[0].toUpperCase() + detail.noun.slice(1)} →</Link>
            <p className={s.note}>Prices depend on group size and dates — contact us for a quote.</p>
          </aside>
        </div>
      </section>

      <Cta />
      <MobileEnquireBar href={enquiryHref(program.name)} label={`Enquire About This ${detail.noun[0].toUpperCase() + detail.noun.slice(1)} →`} />
    </>
  );
}
