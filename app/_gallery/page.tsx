import type { Metadata } from 'next';
import Cta from '@/components/Cta';
import GalleryBrowser from '@/components/GalleryBrowser';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Photo Gallery',
  description: 'Photo gallery from Himalayan Holidays camps, corporate events, team building activities and treks across Pakistan.',
};

export default function Gallery() {
  return (
    <>
      <PageHero
        image="hh-004.jpg"
        eyebrow="Photo Gallery"
        title={<>Moments from our <em>camps &amp; events</em></>}
        intro="Luxury event camps, team building in the hills, and nights around the fire."
        crumbs={[{ label: 'Photo Gallery' }]}
      />
      <section>
        <div className="container">
          <GalleryBrowser />
        </div>
      </section>
      <Cta />
    </>
  );
}
