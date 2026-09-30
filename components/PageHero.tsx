import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { img } from '@/lib/data';

type Props = {
  image: string;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  /** Trail after "Home"; the last item is the current page and has no href */
  crumbs: { label: string; href?: string }[];
};

export default function PageHero({ image, eyebrow, title, intro, crumbs }: Props) {
  return (
    <section className="page-hero" style={{ '--hero': `url('${img(image)}')` } as CSSProperties}>
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map(c => (
            <span key={c.label} style={{ display: 'contents' }}>
              <span aria-hidden="true">/</span>
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}
