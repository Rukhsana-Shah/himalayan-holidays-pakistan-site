'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PROGRAMS, PROGRAM_CATEGORIES, img, programHref, type ProgramCategory } from '@/lib/data';
import s from './ProgramExplorer.module.css';

type Filter = 'all' | ProgramCategory;

export default function ProgramExplorer() {
  const [filter, setFilter] = useState<Filter>('all');
  const filters: [Filter, string][] = [['all', 'All Programs'], ...(Object.entries(PROGRAM_CATEGORIES) as [ProgramCategory, string][])];
  const shown = PROGRAMS.filter(p => filter === 'all' || p.category === filter);

  return (
    <>
      <div className={`pills ${s.filters}`} role="group" aria-label="Filter programs">
        {filters.map(([key, label]) => (
          <button key={key} className={`pill${filter === key ? ' active' : ''}`} aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className={s.grid}>
        {shown.map(p => {
          const { href, external, cta } = programHref(p);
          const body = (
            <>
              <span className={s.cat}>{PROGRAM_CATEGORIES[p.category]}</span>
              <h3>{p.name}</h3>
              {p.meta && <span className={s.meta}>{p.meta}</span>}
              <span className={s.more}>{cta} →</span>
            </>
          );
          const style = { '--bg': `url('${img(p.image)}')` } as React.CSSProperties;
          return external
            ? <a key={p.name} className={s.card} style={style} href={href} target="_blank" rel="noopener">{body}</a>
            : <Link key={p.name} className={s.card} style={style} href={href}>{body}</Link>;
        })}
      </div>
    </>
  );
}
