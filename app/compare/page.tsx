import type { Metadata } from 'next';
import { Suspense } from 'react';
import CompareTool from '@/components/CompareTool';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import PhotoCredits from '@/components/PhotoCredits';

export const metadata: Metadata = {
  title: 'Compare Destinations',
  description: 'Compare two Pakistan destinations side by side — suggested time, activity level, who each suits, when to go, getting there and whether they combine in one trip.',
};

export default function Compare() {
  return (
    <>
      <PageHero
        image="dest-skardu-valley.jpg"
        eyebrow="Compare Destinations"
        title={<>Not sure where to go? <em>Compare them side by side</em></>}
        intro="No destination is best for everyone. See how two places differ — time needed, effort, seasons and access — and choose the one that suits you."
        crumbs={[{ label: 'Destinations', href: '/destinations' }, { label: 'Compare' }]}
      />

      <section className="tint">
        <div className="container">
          {/* useSearchParams (for ?a= & ?b=) needs a Suspense boundary */}
          <Suspense>
            <CompareTool />
          </Suspense>
          <PhotoCredits files={['dest-skardu-valley.jpg']} />
        </div>
      </section>

      <Cta />
    </>
  );
}
