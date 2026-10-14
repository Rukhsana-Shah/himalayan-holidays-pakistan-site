'use client';

import { useState } from 'react';
import ProgramCards from './ProgramCards';
import { PROGRAMS, PROGRAM_CATEGORIES, type ProgramCategory } from '@/lib/data';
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
      <ProgramCards programs={shown} />
    </>
  );
}
