import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import Cta from './Cta';
import PageHero from './PageHero';
import PhotoCredits from './PhotoCredits';
import { GUIDE_PAGES, GUIDE_REVIEWED, findGuidePage, guideHref } from '@/lib/travelGuide';
import s from './TravelGuide.module.css';

export function guideMetadata(slug: string): Metadata {
  const page = findGuidePage(slug);
  return { title: `${page.title} — Pakistan Travel Guide`, description: page.summary };
}

/** Frame for one travel guide topic: hero, topic navigation, the page's sections, then a pager. */
export default function GuidePage({ slug, heading, children }: { slug: string; heading: ReactNode; children: ReactNode }) {
  const page = findGuidePage(slug);
  const i = GUIDE_PAGES.indexOf(page);
  const prev = GUIDE_PAGES[i - 1];
  const next = GUIDE_PAGES[i + 1];

  return (
    <>
      <PageHero
        image={page.image}
        eyebrow="Pakistan Travel Guide"
        title={heading}
        intro={page.summary}
        crumbs={[{ label: 'Travel Guide', href: '/travel-guide' }, { label: page.nav }]}
      />
      <GuideNav current={slug} />

      {children}

      <nav className={`tint ${s.pagerWrap}`} aria-label="More of the travel guide">
        <div className={`container ${s.pager}`}>
          {prev ? <Link href={guideHref(prev.slug)}><small>← Previous</small><b>{prev.nav}</b></Link> : <span />}
          <Link href="/travel-guide" className={s.all}>All topics</Link>
          {next ? <Link href={guideHref(next.slug)} className={s.next}><small>Next →</small><b>{next.nav}</b></Link> : <span />}
        </div>
      </nav>
      <div className="container" style={{ paddingBottom: 28 }}><PhotoCredits files={[page.image]} /></div>

      <Cta />
    </>
  );
}

export function GuideNav({ current }: { current?: string }) {
  return (
    <div className={s.tocBar}>
      <nav className={`container ${s.toc}`} aria-label="Travel guide topics">
        {GUIDE_PAGES.map(p => (
          <Link key={p.slug} href={guideHref(p.slug)} aria-current={p.slug === current ? 'page' : undefined}>{p.nav}</Link>
        ))}
      </nav>
      <p className={`container ${s.reviewed}`}>Practical information last reviewed {GUIDE_REVIEWED}. Conditions change — we confirm the details for your dates when we send your program.</p>
    </div>
  );
}
