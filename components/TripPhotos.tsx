import PhotoGrid from './PhotoGrid';
import type { TripPhoto } from '@/lib/tripPhotos';
import s from './TripPhotos.module.css';

/** "From our trips" grid of our own photos; each opens full-size in a lightbox. */
export default function TripPhotos({ photos }: { photos: TripPhoto[] }) {
  return <PhotoGrid photos={photos} className={s.grid} sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 20vw" />;
}
