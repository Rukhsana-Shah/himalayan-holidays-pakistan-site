'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { LIVE_SITE, REGIONS, img } from '@/lib/data';
import s from './RegionTabs.module.css';

const keyFromHash = () => window.location.hash.match(/^#region-(\w+)/)?.[1];

export default function RegionTabs() {
  const [active, setActive] = useState(REGIONS[0].key);
  const panelRef = useRef<HTMLDivElement>(null);

  // Deep links like /#region-punjab (footer, About Pakistan) open that tab
  useEffect(() => {
    const sync = () => {
      const key = keyFromHash();
      if (key && REGIONS.some(r => r.key === key)) {
        setActive(key);
        requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: 'smooth' }));
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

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
            aria-controls={`region-${r.key}`}
            className={`pill${r.key === active ? ' active' : ''}`}
            onClick={() => setActive(r.key)}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className={s.panel} id={`region-${region.key}`} role="tabpanel" aria-labelledby={`tab-${region.key}`} ref={panelRef}>
        <div className={s.visual} style={{ backgroundImage: `url('${img(region.image)}')` } as CSSProperties}>
          <div>
            <h3>{region.name}</h3>
            <p>{region.tagline}</p>
          </div>
        </div>
        <div className={s.body}>
          <h4>Destinations</h4>
          <div className={s.cities}>
            {region.cities.map(c => (
              <a key={c.page} href={LIVE_SITE + c.page} target="_blank" rel="noopener">{c.name}</a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
