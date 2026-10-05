import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import PhotoCredits from '@/components/PhotoCredits';
import ProgramExplorer from '@/components/ProgramExplorer';
import { PROGRAMS, PROGRAM_DETAILS, img } from '@/lib/data';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Programs',
  description: 'Treks, expeditions, family holidays and special interest tours in Pakistan — K2 Base Camp, Nanga Parbat, Hunza, Deosai, Cholistan camel safari, Taxila and more.',
};

const k2 = PROGRAM_DETAILS['k2-base-camp'];

export default function Programs() {
  return (
    <>
      <PageHero
        image="hh-005.jpg"
        eyebrow="Programs"
        title={<>Treks, expeditions &amp; <em>holidays</em> across Pakistan</>}
        intro="From the glaciers of the Karakoram to the dunes of Cholistan — choose a program below, or ask us to tailor one for your group."
        crumbs={[{ label: 'Programs' }]}
      />

      <section className="tint">
        <div className="container">
          <article className={s.featured}>
            <Image src={img('prog-k2.jpg')} alt="K2, the world’s second-highest mountain" width={1280} height={960} sizes="(max-width: 900px) 100vw, 55vw" priority />
            <div className={s.featuredBody}>
              <span className="eyebrow">Featured Expedition</span>
              <h2>K-2 Base Camp Trek</h2>
              <p>Walk the 55&nbsp;km Baltoro glacier through the most heavily glaciated region outside the polar regions, to Concordia and the foot of the world’s second-highest mountain.</p>
              <div className={s.facts}>
                {k2.facts.map(f => <span key={f.label}><b>{f.value}</b>{f.label}</span>)}
              </div>
              <Link className="btn btn-teal" href="/programs/k2-base-camp">View Itinerary →</Link>
            </div>
          </article>

          <ProgramExplorer />
          <PhotoCredits files={PROGRAMS.map(p => p.image)} />
        </div>
      </section>

      <Cta />
    </>
  );
}
