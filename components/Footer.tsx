import Link from 'next/link';
import { LogoMark } from './Logo';
import { CONTACT, REGIONS } from '@/lib/data';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo">
              <LogoMark />
              <span><strong>Himalayan Holidays</strong><small>Pakistan</small></span>
            </Link>
            <p>Tours, treks, mountaineering expeditions and corporate outdoor events in unique locations across Pakistan since 1999.</p>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/company-profile">Company Profile</Link></li>
              <li><Link href="/founder">Our Founder</Link></li>
              <li><Link href="/why-us">Why Us</Link></li>
              <li><Link href="/programs">Programs</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/corporate-events">Corporate Events</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Plan Your Trip</h4>
            <ul>
              <li><Link href="/plan-your-trip">Trip Finder</Link></li>
              <li><Link href="/travel-guide">Pakistan Travel Guide</Link></li>
              <li><Link href="/compare">Compare Destinations</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/about-pakistan">About Pakistan</Link></li>
            </ul>
          </div>
          <div>
            <h4>Regions</h4>
            <ul>
              {REGIONS.map(r => (
                <li key={r.key}><Link href={`/destinations#${r.key}`}>{r.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <ul>
              <li>203, Musawat Building, Zero Point, Islamabad</li>
              <li><a href={`tel:${CONTACT.phone.tel}`}>{CONTACT.phone.label}</a></li>
              <li><a href={`tel:${CONTACT.mobile.tel}`}>{CONTACT.mobile.label}</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="copyright">© Copyright 2006 – Himalayan Holidays Pakistan. All rights reserved.</div>
      </div>
    </footer>
  );
}
