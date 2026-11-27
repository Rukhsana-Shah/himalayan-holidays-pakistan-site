import Link from 'next/link';
import type { CSSProperties } from 'react';
import { img } from '@/lib/data';

export default function Cta({ id }: { id?: string }) {
  return (
    <section className="cta" id={id} style={{ '--cta-img': `url('${img('hh-003.jpg')}')` } as CSSProperties}>
      <div className="container">
        <span className="eyebrow">Plan Your Trip</span>
        <h2 className="title">Let’s build your package together</h2>
        <p>Tell us about your event or holiday and we will design a program that fits your needs, interests and budget.</p>
        <div className="cta-actions">
          <Link href="/plan-your-trip" className="btn btn-gold">Find Your Trip →</Link>
          <Link href="/contact" className="btn btn-ghost">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
