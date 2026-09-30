'use client';

import Link from 'next/link';
import { useState } from 'react';
import { REGIONS, img } from '@/lib/data';
import { destinationsIn, type RegionKey } from '@/lib/destinations';
import s from './RegionTabs.module.css';

export default function RegionTabs() {
  const [active, setActive] = useState<RegionKey>(REGIONS[0].key);
  const region = REGIONS.find(r => r.key === active)!;

  return (
    <>
      <div className={`pills ${s.tabs}`} role="tablist" aria-label="Regions">
        {REGIONS.map(r => (
          <button
            key={r.key}
            role="tab"
            id={`tab-${r.key}`}
            aria-selected={r.key === active}
            aria-controls="region-panel"
            className={`pill${r.key === active ? ' active' : ''}`}
            onClick={() => setActive(r.key)}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className={s.panel} id="region-panel" role="tabpanel" aria-labelledby={`tab-${region.key}`}>
        <div className={s.visual} style={{ backgroundImage: `url('${img(region.image)}')` }}>
          <div>
            <h3>{region.name}</h3>
            <p>{region.tagline}</p>
          </div>
        </div>
        <div className={s.body}>
          <h4>Destinations</h4>
          <div className={s.cities}>
            {destinationsIn(region.key).map(d => (
              <Link key={d.slug} href={`/destinations/${d.slug}`}>{d.name}</Link>
            ))}
          </div>
          <Link className={s.all} href={`/destinations#${region.key}`}>All {region.name} destinations →</Link>
        </div>
      </div>
    </>
  );
}
