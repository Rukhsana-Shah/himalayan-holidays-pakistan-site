import type { Metadata } from 'next';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import PhotoCredits from '@/components/PhotoCredits';
import TripFinder from '@/components/TripFinder';

export const metadata: Metadata = {
  title: 'Plan Your Trip',
  description: 'Answer four quick questions — interests, time, travel dates and pace — and see which Himalayan Holidays programs suit you best.',
};

export default function PlanYourTrip() {
  return (
    <>
      <PageHero
        image="dest-hunza-valley.jpg"
        eyebrow="Plan Your Trip"
        title={<>Find the right <em>Pakistan trip</em> for you</>}
        intro="Four quick questions, no sign-up. We will point you to the programs that fit your interests, time and season — then shape the details with you."
        crumbs={[{ label: 'Plan Your Trip' }]}
      />

      <section className="tint">
        <div className="container">
          <TripFinder />
          <PhotoCredits files={['dest-hunza-valley.jpg']} />
        </div>
      </section>

      <Cta />
    </>
  );
}
