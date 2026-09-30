import s from './FactBar.module.css';

/** Teal strip of key facts shown under a detail page's hero. */
export default function FactBar({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <section className={s.bar}>
      <div className={`container ${s.grid}`} style={{ '--cols': Math.min(facts.length, 4), '--cols-sm': Math.min(facts.length, 2) } as React.CSSProperties}>
        {facts.map(f => <div key={f.label}><strong>{f.value}</strong><span>{f.label}</span></div>)}
      </div>
    </section>
  );
}
