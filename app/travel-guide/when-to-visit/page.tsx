import Link from 'next/link';
import GuidePage, { guideMetadata } from '@/components/TravelGuide';
import s from '@/components/TravelGuide.module.css';

const SLUG = 'when-to-visit';
export const metadata = guideMetadata(SLUG);

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

// best = ideal months, ok = possible but hotter, colder or quieter. Taken from the destination and program pages.
const SEASONS: { place: string; href: string; best: number[]; ok?: number[]; note: string }[] = [
  { place: 'Hunza & Gilgit', href: '/destinations/hunza-valley', best: [5, 6, 7, 8, 9, 10], ok: [3, 4, 11], note: 'Blossom in spring, golden poplars in autumn' },
  { place: 'Skardu & Baltistan', href: '/destinations/skardu-valley', best: [4, 5, 6, 7, 8, 9, 10], note: 'Apricot blossom in April; Deosai open only in summer' },
  { place: 'High treks — K-2, passes', href: '/programs', best: [6, 7, 8, 9], ok: [5, 10], note: 'K-2 Base Camp runs May – September' },
  { place: 'Kaghan & Naran', href: '/destinations/kaghan-valley', best: [5, 6, 7, 8, 9], note: 'Babusar Pass opens in summer' },
  { place: 'Swat', href: '/destinations/swat-valley', best: [3, 4, 5, 6, 7, 8, 9, 10], ok: [11, 12, 1, 2], note: 'All year — skiing at Malam Jabba in winter' },
  { place: 'Lahore & Punjab cities', href: '/destinations/lahore', best: [10, 11, 12, 1, 2, 3], note: 'Very hot summers; monsoon July – August' },
  { place: 'Cholistan, Multan & Bahawalpur', href: '/destinations/cholistan', best: [11, 12, 1, 2], ok: [10, 3], note: 'Extreme summer heat' },
  { place: 'Sindh — Karachi, Moenjodaro', href: '/destinations/moenjodaro', best: [11, 12, 1, 2], ok: [10, 3], note: 'Long, hot summers' },
  { place: 'Quetta & Ziarat', href: '/destinations/quetta', best: [5, 6, 7, 8, 9], ok: [4, 10], note: 'Cool in summer; cold, snowy winters' },
  { place: 'The Makran coast', href: '/destinations/makran-coast', best: [10, 11, 12, 1, 2, 3], note: 'Hot and humid in summer' },
];

const LABEL = { best: 'Best', ok: 'Possible', off: 'Not recommended' };

export default function WhenToVisit() {
  return (
    <GuidePage slug={SLUG} heading={<>When to visit <em>Pakistan</em></>}>
      <section>
        <div className="container">
          <span className="eyebrow">A Season for Every Region</span>
          <h2 className="title">Mountains in summer, plains in winter</h2>
          <p className="lead">The mountains are at their best from late spring to autumn. The plains, deserts and Sindh are best in the cool months from November to February. Spring blossom (March – April) and autumn colour (October – November) are the most photogenic times in the northern valleys.</p>

          <div className={s.tableWrap}>
            <table className={s.calendar}>
              <caption className="sr-only">Best months to visit each region</caption>
              <thead>
                <tr><th scope="col">Where</th>{MONTHS.map((m, i) => <th scope="col" key={i}>{m}</th>)}<th scope="col" className={s.noteCol}>Notes</th></tr>
              </thead>
              <tbody>
                {SEASONS.map(r => (
                  <tr key={r.place}>
                    <th scope="row"><Link href={r.href}>{r.place}</Link></th>
                    {MONTHS.map((_, i) => {
                      const m = i + 1;
                      const level = r.best.includes(m) ? 'best' : r.ok?.includes(m) ? 'ok' : 'off';
                      return <td key={i} className={s[level]} title={LABEL[level]}><span className="sr-only">{LABEL[level]}</span></td>;
                    })}
                    <td className={s.noteCol}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.legend}><span className={s.best} /> Best <span className={s.ok} /> Possible — hotter, colder or quieter <span className={s.off} /> Not recommended</p>
        </div>
      </section>

      <section className="tint">
        <div className="container">
          <div className={s.cards}>
            <div className="card">
              <h3>Trekking and high-altitude travel</h3>
              <p>The high passes and glaciers are only open in summer, from about June to September; K-2 Base Camp treks run from May to September. Lower valley treks such as Rakaposhi Base Camp and Upper Hunza run from May to October.</p>
              <p><Link href="/programs">See the trekking programs</Link></p>
            </div>
            <div className="card">
              <h3>Blossom and autumn colour</h3>
              <p>In spring the valleys of Hunza and Baltistan turn white with apricot and cherry blossom. In autumn the poplars and orchards turn gold — October is usually the best month to see it.</p>
              <p><Link href="/destinations/hunza-valley">Hunza Valley</Link> · <Link href="/destinations/skardu-valley">Skardu Valley</Link></p>
            </div>
            <div className="card">
              <h3>Winter in the plains and deserts</h3>
              <p>From November to February the heat of Punjab, Sindh and Cholistan gives way to warm days and cool nights — the time for Mughal Lahore, Moenjodaro and camel safaris in the desert.</p>
              <p><Link href="/programs/cholistan-camel-safari">Cholistan Desert Camel Safari</Link></p>
            </div>
            <div className="card">
              <h3>Summer heat and the monsoon</h3>
              <p>From May to September the plains are very hot, and the monsoon brings heavy rain in July and August. It is the best time to head north, where the valleys are cool and green.</p>
              <p><Link href="/compare">Compare destinations</Link></p>
            </div>
          </div>
        </div>
      </section>
    </GuidePage>
  );
}
