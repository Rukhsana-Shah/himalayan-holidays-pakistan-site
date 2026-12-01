import type { Metadata } from 'next';
import { Suspense } from 'react';
import ContactForm from '@/components/ContactForm';
import PageHero from '@/components/PageHero';
import { CONTACT } from '@/lib/data';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact Himalayan Holidays Pakistan — 04 Hassan Plaza, Saidpur Market, Sector G-7/1, Zero Point, Islamabad 44000. Phone +92-51-2202886, mobile +92-300-8509816.',
};

export default function Contact() {
  return (
    <>
      <PageHero
        image="hh-022.jpg"
        eyebrow="Contact Us"
        title={<>Let’s plan your <em>next journey</em></>}
        intro="Tell us what you have in mind — a trek, an expedition, a family holiday or a corporate event — and we will get back to you with a program."
        crumbs={[{ label: 'Contact Us' }]}
      />

      <section className="tint">
        <div className={`container ${s.contact}`}>
          <div className={s.info}>
            <div className="card"><h3>Office</h3><p>{CONTACT.address[0]}<br />{CONTACT.address[1]}</p></div>
            <div className="card"><h3>Phone</h3><p><a href={`tel:${CONTACT.phone.tel}`}>{CONTACT.phone.label}</a></p></div>
            <div className="card"><h3>Mobile</h3><p><a href={`tel:${CONTACT.mobile.tel}`}>{CONTACT.mobile.label}</a></p></div>
            <div className="card">
              <h3>Email</h3>
              <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br /><a href={`mailto:${CONTACT.altEmail}`}>{CONTACT.altEmail}</a></p>
            </div>
            <iframe
              className={s.map}
              title="Map of Saidpur Market, Sector G-7/1, Islamabad"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Hassan+Plaza,+Saidpur+Market,+G-7/1,+Islamabad+44000,+Pakistan&output=embed"
            />
          </div>

          {/* useSearchParams (for ?program=) needs a Suspense boundary */}
          <Suspense>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
