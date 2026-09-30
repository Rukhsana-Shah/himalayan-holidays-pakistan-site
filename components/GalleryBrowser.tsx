'use client';

import { useState } from 'react';
import PhotoGrid from './PhotoGrid';
import { PHOTOS, type PhotoCategory } from '@/lib/data';
import s from './GalleryBrowser.module.css';

type Filter = 'all' | PhotoCategory;
const FILTERS: [Filter, string][] = [['all', 'All'], ['events', 'Corporate Events'], ['camps', 'Camps'], ['adventure', 'Activities']];

export default function GalleryBrowser() {
  const [filter, setFilter] = useState<Filter>('all');
  const photos = PHOTOS.map(p => ({ ...p, hidden: filter !== 'all' && p.category !== filter }));

  return (
    <>
      <div className={`pills ${s.filters}`} role="group" aria-label="Filter photos">
        {FILTERS.map(([key, label]) => (
          <button key={key} className={`pill${filter === key ? ' active' : ''}`} aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label}
          </button>
        ))}
      </div>
      <PhotoGrid photos={photos} className={s.masonry} captionClassName={s.caption} sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" />
    </>
  );
}
