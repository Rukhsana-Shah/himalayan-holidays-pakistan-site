import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import AwardSection from '@/components/AwardSection';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import PhotoCredits from '@/components/PhotoCredits';
import { CONTACT } from '@/lib/data';
import s from './page.module.css';

// The QR code in public/founder points here; regenerate it if this URL changes
const PAGE_URL = 'https://www.himalayanholidays.com.pk/founder';
// …and public/founder/whatsapp-qr.* opens a WhatsApp chat with this number
const WHATSAPP = { label: '+92 300 8509816', url: 'https://wa.me/923008509816' };
// The profile QR is hidden until the domain serves this site; set to true to show it again
const SHOW_PROFILE_QR = false;

export const metadata: Metadata = {
  title: 'Najeeb Ahmed Khan — Founder & CEO, Chairman PATO',
  description: 'Najeeb Ahmed Khan, founder and CEO of Himalayan Holidays (Pvt) Ltd and Chairman of the Pakistan Association of Tour Operators (PATO) — winner of the World Responsible Tourism Award 2011.',
  alternates: { canonical: '/founder' },
};

export default function Founder() {
  return (
    <>
      <PageHero
        image="dest-hunza-valley.jpg"
        eyebrow="Founder & CEO · Chairman, PATO"
        title={<>Najeeb Ahmed <em>Khan</em></>}
        intro="Founder and chief executive of Himalayan Holidays (Pvt) Ltd, organizing tours, treks, expeditions and outdoor events across Pakistan since 1999 — and Chairman of the Pakistan Association of Tour Operators."
        crumbs={[{ label: 'Company Profile', href: '/company-profile' }, { label: 'Founder' }]}
      />

      <section className="tint">
        <div className={`container ${s.profile}`}>
          <div className={`card ${s.card}`}>
            <Image className={s.portrait} src="/founder/najeeb-ahmed-khan-portrait.jpg" alt="Najeeb Ahmed Khan" width={400} height={600} sizes="200px" priority />
            <div className={s.identity}>
              <h2>Najeeb Ahmed Khan</h2>
              <p className={s.role}>CEO, Himalayan Holidays (Pvt) Ltd Pakistan</p>
              <p className={s.role}>Chairman, <a href="https://www.pato.org.pk/" target="_blank" rel="noopener">Pakistan Association of Tour Operators (PATO)</a></p>
              <span className={s.badge}>Winner of the World Responsible Tourism Award 2011</span>

              <dl className={s.contact}>
                <div><dt>Office</dt><dd><a href={`tel:${CONTACT.phone.tel}`}>{CONTACT.phone.label}</a></dd></div>
                <div><dt>Mobile</dt><dd><a href={`tel:${CONTACT.mobile.tel}`}>{CONTACT.mobile.label}</a></dd></div>
                <div><dt>WhatsApp</dt><dd><a href={WHATSAPP.url} target="_blank" rel="noopener">{WHATSAPP.label}</a></dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
                <div><dt>Web</dt><dd><Link href="/">www.himalayanholidays.com.pk</Link></dd></div>
                <div><dt>Address</dt><dd>{CONTACT.address[0]}, Islamabad</dd></div>
              </dl>

              <div className={s.actions}>
                <a className="btn btn-gold" href="/founder/najeeb-ahmed-khan.vcf" download>Save Contact</a>
                <a className={`btn ${s.whatsapp}`} href={WHATSAPP.url} target="_blank" rel="noopener">WhatsApp</a>
                <a className="btn btn-teal" href={`mailto:${CONTACT.email}`}>Email Najeeb →</a>
              </div>
            </div>
          </div>

          <div className={s.qrs}>
            {SHOW_PROFILE_QR && (
              <aside className={`card ${s.qr}`}>
                <Image src="/founder/founder-qr.png" alt={`QR code linking to ${PAGE_URL}`} width={984} height={984} sizes="240px" />
                <h3>Scan to open this profile</h3>
                <p className={s.url}>{PAGE_URL.replace('https://', '')}</p>
                <div className={s.downloads}>
                  <a href="/founder/founder-qr.png" download="najeeb-ahmed-khan-qr.png">Download PNG</a>
                  <a href="/founder/founder-qr.svg" download="najeeb-ahmed-khan-qr.svg">Download SVG</a>
                </div>
              </aside>
            )}

            <aside className={`card ${s.qr}`}>
              <Image src="/founder/whatsapp-qr.png" alt={`QR code to chat on WhatsApp with ${WHATSAPP.label}`} width={888} height={888} sizes="240px" />
              <h3>Scan to chat on WhatsApp</h3>
              <p className={s.url}>{WHATSAPP.label}</p>
              <div className={s.downloads}>
                <a href="/founder/whatsapp-qr.png" download="najeeb-ahmed-khan-whatsapp-qr.png">Download PNG</a>
                <a href="/founder/whatsapp-qr.svg" download="najeeb-ahmed-khan-whatsapp-qr.svg">Download SVG</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section>
        <div className={`container ${s.bio}`}>
          <span className="eyebrow">Profile</span>
          <h2 className="title">From five tents and one jeep</h2>
          <p>Najeeb Ahmed Khan founded Himalayan Holidays in 1999 with five tents and a single jeep. Under his leadership it has grown into one of Pakistan’s leading tour operators — organizing everything from trekking expeditions to remote valleys for as few as two people, to outdoor corporate events for 1,200 guests in luxury tents.</p>
          <p>He is Chairman of the <a href="https://www.pato.org.pk/" target="_blank" rel="noopener">Pakistan Association of Tour Operators (PATO)</a>, the national body representing Pakistan’s tour operators.</p>
          <p>Under his leadership the company has taken part in major international tourist expos, including ITB Berlin and World Travel Market London, and built alliances with expedition and safari operators in Africa and Central Asia.</p>
          <p>In 2011 he accepted the Virgin Holidays World Responsible Tourism Award at World Travel Market, London, on behalf of Himalayan Holidays — winner of the Best in a Mountain Environment category, chosen from 1,200 entries in 51 countries.</p>
          <PhotoCredits files={['dest-hunza-valley.jpg']} />
        </div>
      </section>

      <AwardSection />

      <Cta />
    </>
  );
}
