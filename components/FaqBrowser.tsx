'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { FaqTopic } from '@/lib/faq';
import s from './FaqBrowser.module.css';

/** Searchable FAQ, grouped by topic. */
export default function FaqBrowser({ topics }: { topics: FaqTopic[] }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('all');

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (text: string) => words.every(w => text.toLowerCase().includes(w));
  const shown = topics
    .filter(t => topic === 'all' || t.id === topic)
    .map(t => ({ ...t, items: t.items.filter(f => matches(`${f.q} ${f.a}`)) }))
    .filter(t => t.items.length > 0);

  return (
    <div className={s.faq}>
      <div className={s.controls}>
        <label className={s.search}>
          <span className="sr-only">Search the questions</span>
          <input type="search" placeholder="Search — e.g. flights, deposit, altitude" value={query} onChange={e => setQuery(e.target.value)} />
        </label>
        <div className="pills" role="group" aria-label="Filter by topic">
          {[{ id: 'all', title: 'All topics' }, ...topics].map(t => (
            <button key={t.id} type="button" className={`pill${topic === t.id ? ' active' : ''}`} aria-pressed={topic === t.id} onClick={() => setTopic(t.id)}>
              {t.title}
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <div className={`card ${s.empty}`}>
          <p>No questions match “{query}”. Ask us directly — we usually reply within one or two working days.</p>
          <Link className="btn btn-gold" href="/contact">Ask a question →</Link>
        </div>
      ) : shown.map(t => (
        <div key={t.id} className={s.topic} id={t.id}>
          <h2>{t.title}</h2>
          {t.items.map(f => (
            <details key={f.q} className={s.item} open={words.length > 0}>
              <summary>{f.q}</summary>
              <div className={s.answer}>
                <p>{f.a}</p>
                {f.links && (
                  <p className={s.links}>{f.links.map(l => <Link key={l.href} href={l.href}>{l.label} →</Link>)}</p>
                )}
              </div>
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}
