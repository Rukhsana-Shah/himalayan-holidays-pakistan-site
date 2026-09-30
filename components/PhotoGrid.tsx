'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';
import Lightbox, { type LightboxPhoto } from './Lightbox';
import { IMG_H, IMG_W, img } from '@/lib/data';

export type GridPhoto = { file: string; alt: string; className?: string; hidden?: boolean };

type Props = {
  photos: GridPhoto[];
  className: string;
  /** Class for the hover caption; omit for no caption */
  captionClassName?: string;
  sizes?: string;
};

/** Grid of photo links that open full-size in a lightbox. */
export default function PhotoGrid({ photos, className, captionClassName, sizes = '(max-width: 900px) 50vw, 25vw' }: Props) {
  const [open, setOpen] = useState<LightboxPhoto | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <div className={className}>
        {photos.map(p => (
          <a
            key={p.file}
            href={img(p.file)}
            className={p.className}
            hidden={p.hidden}
            onClick={e => { e.preventDefault(); setOpen({ src: img(p.file), alt: p.alt }); }}
          >
            <Image src={img(p.file)} alt={p.alt} width={IMG_W} height={IMG_H} sizes={sizes} />
            {captionClassName && <span className={captionClassName}>{p.alt}</span>}
          </a>
        ))}
      </div>
      <Lightbox photo={open} onClose={close} />
    </>
  );
}
