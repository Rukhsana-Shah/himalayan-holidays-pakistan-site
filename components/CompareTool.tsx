'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { ReactNode } from 'react';
import { PROGRAMS, REGIONS, findRegion, programHref } from '@/lib/data';
import { DESTINATION_GUIDES, gettingThere, whenToGo } from '@/lib/destinationGuides';
import { DESTINATIONS, findDestination, type Destination } from '@/lib/destinations';
import s from './CompareTool.module.css';

const DEFAULTS = ['hunza-valley', 'skardu-valley'];

/** Two destinations side by side, chosen from dropdowns and kept in the URL (?a=…&b=…) so comparisons can be shared. */
export default function CompareTool() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const picked = (['a', 'b'] as const).map((k, i) => findDestination(params.get(k) ?? '') ?? findDestination(DEFAULTS[i])!);
  const [a, b] = picked;

  const choose = (k: 'a' | 'b', slug: string) => {
    const next = new URLSearchParams({ a: a.slug, b: b.slug });
    next.set(k, slug);
    router.replace(`${pathname}?${next}`, { scroll: false });
  };

  const rows: { label: string; render: (d: Destination) => ReactNode }[] = [
    { label: 'In short', render: d => d.summary },
    { label: 'Region', render: d => findRegion(d.region).name },
    { label: 'Suggested time', render: d => DESTINATION_GUIDES[d.slug]?.duration },
    { label: 'Activity level', render: d => DESTINATION_GUIDES[d.slug]?.activity },
    { label: 'Best for', render: d => DESTINATION_GUIDES[d.slug]?.bestFor },
    { label: 'When to go', render: whenToGo },
    { label: 'Getting there', render: gettingThere },
    { label: 'Where to stay', render: d => d.info?.find(i => i.title === 'Where to stay')?.text },
    {
      label: 'Highlights',
      render: d => d.highlights?.length ? <ul className={s.list}>{d.highlights.slice(0, 5).map(h => <li key={h.title}>{h.title}</li>)}</ul> : undefined,
    },
    {
      label: 'Related programs',
      render: d => {
        const programs = PROGRAMS.filter(p => d.programs?.includes(p.name));
        if (!programs.length) return undefined;
        return (
          <ul className={s.list}>
            {programs.map(p => {
              const { href, external } = programHref(p);
              return <li key={p.name}>{external ? <a href={href} target="_blank" rel="noopener">{p.name}</a> : <Link href={href}>{p.name}</Link>}</li>;
            })}
          </ul>
        );
      },
    },
  ];

  return (
    <div className={s.tool}>
      <div className={s.pickers}>
        {picked.map((d, i) => {
          const k = i === 0 ? 'a' : 'b';
          return (
            <label key={k} className={s.picker}>
              <span>{i === 0 ? 'Compare' : 'With'}</span>
              <select value={d.slug} onChange={e => choose(k, e.target.value)}>
                {REGIONS.map(r => (
                  <optgroup key={r.key} label={r.name}>
                    {DESTINATIONS.filter(x => x.region === r.key).map(x => <option key={x.slug} value={x.slug}>{x.name}</option>)}
                  </optgroup>
                ))}
              </select>
            </label>
          );
        })}
      </div>

      <div className={s.verdict}>
        <h2>Can I visit both in one trip?</h2>
        <p>{combineVerdict(a, b)}</p>
      </div>

      <div className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <td />
              {picked.map((d, i) => <th key={i} scope="col"><Link href={`/destinations/${d.slug}`}>{d.name} →</Link></th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {picked.map((d, i) => <td key={i} data-label={d.name}>{r.render(d) ?? <span className={s.na}>Ask us</span>}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={s.next}>
        <p>Still deciding? Tell us what matters most to you and we will suggest the right mix.</p>
        <Link className="btn btn-gold" href={`/contact?message=${encodeURIComponent(`I'm deciding between ${a.name} and ${b.name}.`)}`}>Ask for advice →</Link>
      </div>
    </div>
  );
}

function combineVerdict(a: Destination, b: Destination): string {
  if (a.slug === b.slug) return 'Pick two different destinations to compare them.';
  const linked = DESTINATION_GUIDES[a.slug]?.combine.includes(b.slug) || DESTINATION_GUIDES[b.slug]?.combine.includes(a.slug);
  if (linked) return `Yes — ${a.name} and ${b.name} combine well in a single trip.`;
  if (a.region === b.region) return `Often, yes — both are in ${findRegion(a.region).name}. Ask us how many days you would need to see both well.`;
  return `Possible, but they are in different regions (${findRegion(a.region).name} and ${findRegion(b.region).name}) and may be best at different times of year — check the “When to go” rows below, and allow extra days for travel between them.`;
}
