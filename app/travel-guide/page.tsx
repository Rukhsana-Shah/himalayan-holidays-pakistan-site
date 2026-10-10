import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import PhotoCredits from '@/components/PhotoCredits';
import { GuideNav } from '@/components/TravelGuide';
import { IMG_H, IMG_W, img } from '@/lib/data';
import { GUIDE_PAGES, guideHref } from '@/lib/travelGuide';
import s from '@/components/TravelGuide.module.css';

export const metadata: Metadata = {
  title: 'Pakistan Travel Guide',
  description: 'Know before you go — when to visit each region of Pakistan, realistic travel times, safety and official advisories, visas, altitude, packing and what affects the cost of a trip.',
};

export default function TravelGuide() {
  return (
    <>
      <PageHero
        image="dest-skardu-valley.jpg"
        eyebrow="Pakistan Travel Guide"
        title={<>Know before you go — <em>honest answers</em> for planning a trip</>}
        intro="When to come, how long journeys really take, safety, visas, altitude and costs — the practical questions to settle before you book."
        crumbs={[{ label: 'Travel Guide' }]}
      />
      <GuideNav />

      <section className="tint">
        <div className="container">
          <div className={s.hub}>
            {GUIDE_PAGES.map(p => (
              <Link key={p.slug} href={guideHref(p.slug)} className={s.hubCard}>
                <Image src={img(p.image)} alt="" width={IMG_W} height={IMG_H} sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw" />
                <div>
                  <h2>{p.title}</h2>
                  <p>{p.summary}</p>
                  <span>Read the guide →</span>
                </div>
              </Link>
            ))}
          </div>
          <PhotoCredits files={['dest-skardu-valley.jpg', ...GUIDE_PAGES.map(p => p.image)]} />
        </div>
      </section>

      <Cta />
    </>
  );
}
