import type { Metadata } from 'next';
import Cta from '@/components/Cta';
import FaqBrowser from '@/components/FaqBrowser';
import PageHero from '@/components/PageHero';
import { FAQ } from '@/lib/faq';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about travelling in Pakistan with Himalayan Holidays — planning, flights and transport, safety, payments, accommodation and booking.',
};

// Lets search engines show the answers directly
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.flatMap(t => t.items).map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\u003c') }} />
      <PageHero
        image="hh-007.jpg"
        eyebrow="FAQ"
        title={<>Questions travellers <em>often ask us</em></>}
        intro="Search or browse by topic. If your question is not here, ask us — we are happy to help."
        crumbs={[{ label: 'FAQ' }]}
      />

      <section className="tint">
        <div className="container">
          <FaqBrowser topics={FAQ} />
        </div>
      </section>

      <Cta />
    </>
  );
}
