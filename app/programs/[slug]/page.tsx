import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import { PROGRAMS, PROGRAM_DETAILS, enquiryHref } from '@/lib/data';
import s from './page.module.css';

type Params = { slug: string };

// Only programs with a PROGRAM_DETAILS entry get a page; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return Object.keys(PROGRAM_DETAILS).map(slug => ({ slug }));
}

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
        crumbs={[{ label: 'Programs', href: '/programs' }, { label: program.name }]}
      />

      <section className={s.factbar}>
        <div className={`container ${s.factGrid}`}>
          {detail.facts.map(f => <div key={f.label}><strong>{f.value}</strong><span>{f.label}</span></div>)}
        </div>
      </section>

      <section>
        <div className={`container ${s.detail}`}>
          <div>
            <span className="eyebrow">Overview</span>
            <h2 className="title">{detail.overviewTitle}</h2>
            <p>{detail.overview}</p>

            <h2 className="title" style={{ marginTop: 56 }}>Day-by-day itinerary</h2>
            <ol className={s.itin}>
              {detail.itinerary.map(d => (
                <li key={d.day}>
                  <span className={s.day}>{d.day}</span>
                  <div><h3>{d.title}</h3><p>{d.text}</p></div>
                </li>
              ))}
            </ol>
          </div>

          <aside className={`card ${s.aside}`}>
            <h3>Services on this trek</h3>
            <ul className="dash-list">{detail.services.map(x => <li key={x}>{x}</li>)}</ul>
            <Link className="btn btn-gold" href={enquiryHref(program.name)}>Enquire About This Trek →</Link>
            <p className={s.note}>Prices depend on group size and dates — contact us for a quote.</p>
          </aside>
        </div>
      </section>

      <Cta />
    </>
  );
}
