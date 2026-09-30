'use client';

import { useEffect } from 'react';

export type LightboxPhoto = { src: string; alt: string };

export default function Lightbox({ photo, onClose }: { photo: LightboxPhoto | null; onClose: () => void }) {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [photo, onClose]);

  return (
    <div
      className={`lightbox${photo ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!photo}
      onClick={e => { if (!(e.target instanceof HTMLImageElement)) onClose(); }}
    >
      <button aria-label="Close">×</button>
      {/* Full-size original; plain img so it isn't resized by next/image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {photo && <img src={photo.src} alt={photo.alt} />}
    </div>
  );
}
