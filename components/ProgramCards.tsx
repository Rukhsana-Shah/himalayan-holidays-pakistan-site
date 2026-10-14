import Link from 'next/link';
import { PROGRAM_CATEGORIES, img, programHref, type Program } from '@/lib/data';
import s from './ProgramExplorer.module.css';

/** Photo cards for a list of programs, linking to each program page */
export default function ProgramCards({ programs }: { programs: Program[] }) {
  return (
    <div className={s.grid}>
      {programs.map(p => {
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
  );
}
