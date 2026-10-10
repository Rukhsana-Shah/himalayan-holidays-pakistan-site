'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PROGRAMS, programHref } from '@/lib/data';
import { QUESTIONS, describe, recommend, type Answers } from '@/lib/tripFinder';
import s from './TripFinder.module.css';

const KEYS = Object.keys(QUESTIONS) as (keyof Answers)[];

export default function TripFinder() {
  const [answers, setAnswers] = useState<Answers>({});
  const [shown, setShown] = useState(false);
  const complete = KEYS.every(k => answers[k]);

  const matches = complete && shown ? recommend(answers as Required<Answers>).slice(0, 3) : [];
  const summary = complete ? describe(answers as Required<Answers>) : '';

  const pick = <K extends keyof Answers>(k: K, v: Answers[K]) => {
    setAnswers(a => ({ ...a, [k]: v }));
    setShown(false);
  };

  return (
    <div className={s.finder}>
      <form
        className={`card ${s.form}`}
        onSubmit={e => {
          e.preventDefault();
          setShown(true);
          requestAnimationFrame(() => document.getElementById('finder-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        }}
      >
        {KEYS.map((k, i) => (
          <fieldset key={k} className={s.q}>
            <legend>{i + 1}. {QUESTIONS[k].title}</legend>
            <div className={s.options}>
              {QUESTIONS[k].options.map(o => (
                <label key={o.value} className={answers[k] === o.value ? s.on : undefined}>
                  <input type="radio" name={k} value={o.value} checked={answers[k] === o.value} onChange={() => pick(k, o.value as never)} />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <button className="btn btn-gold" type="submit" disabled={!complete}>
          {complete ? 'Show my travel options →' : `Answer all ${KEYS.length} questions`}
        </button>
      </form>

      {matches.length > 0 && (
        <div id="finder-results" className={s.results} aria-live="polite">
          <span className="eyebrow">Suggested for you</span>
          <h2 className="title">Three places to start</h2>
          <p className={s.note}>A starting point, not a fixed package — every trip can be shortened, extended or combined with other places.</p>
          <ol className={s.matches}>
            {matches.map(({ candidate: c, reasons, caveats }) => {
              const program = PROGRAMS.find(p => p.name === c.name)!;
              const { href, external } = programHref(program);
              return (
                <li key={c.name} className="card">
                  <h3>{c.name}</h3>
                  <p className={s.meta}>{c.daysLabel} · {c.grade} · {c.season}</p>
                  <ul className={s.why}>
                    {reasons.map(r => <li key={r}>{r}</li>)}
                    {caveats.map(r => <li key={r} className={s.caveat}>{r}</li>)}
                  </ul>
                  {external
                    ? <a className={s.link} href={href} target="_blank" rel="noopener">View program →</a>
                    : <Link className={s.link} href={href}>View program →</Link>}
                </li>
              );
            })}
          </ol>
          <div className={s.next}>
            <p>None of these quite right? Send us your answers and we will suggest a route built around them.</p>
            <Link className="btn btn-teal" href={`/contact?program=${encodeURIComponent(matches[0].candidate.name)}&message=${encodeURIComponent(summary)}`}>
              Send these answers to our team →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
