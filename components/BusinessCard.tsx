import Image from 'next/image';
import Link from 'next/link';
import { CONTACT } from '@/lib/data';
import s from './BusinessCard.module.css';

const PATO_URL = 'https://www.pato.org.pk/aims-objectives/';

/** Najeeb Ahmed Khan's business card, recreated in HTML for the founder page. */
export default function BusinessCard() {
  return (
    <div className={s.card}>
      <div className={s.main}>
        <svg className={s.logo} viewBox="0 0 460 210" role="img" aria-label="Himalayan Holidays Pvt (Ltd) Pakistan — Winner of the World Responsible Tourism Award 2011">
          <defs>
            <path id="bc-arc" d="M 34 196 A 196 168 0 0 1 426 196" />
          </defs>
          <text className={s.arcText}>
            <textPath href="#bc-arc" startOffset="50%" textAnchor="middle">Himalayan Holidays Pvt(Ltd) Pakistan</textPath>
          </text>
          <g className={s.mountain}>
            <path d="M 104 150 C 150 128, 196 96, 232 66 C 250 52, 264 56, 280 76 C 306 108, 344 136, 392 150" />
            <path d="M 132 166 C 150 152, 172 146, 190 140" />
            <path d="M 212 154 C 224 146, 240 144, 248 148" />
            <path d="M 258 96 C 272 116, 284 138, 288 162" />
          </g>
          <rect className={s.ribbon} x="70" y="168" width="320" height="26" rx="13" />
          <text className={s.ribbonText} x="230" y="186" textAnchor="middle" textLength="300" lengthAdjust="spacingAndGlyphs">Winner Of The World Responsible Tourism Award 2011</text>
        </svg>

        <h2 className={s.name}>Najeeb Ahmed Khan</h2>
        <ul className={s.titles}>
          <li>
            <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" /><path d="M4 13 L8.5 7.5 L11 10 L13 8 L16 13" /></svg>
            CEO, Himalayan Holidays Pvt(Ltd)
          </li>
          <li>
            <Image src="/founder/pato-emblem.png" alt="" width={20} height={18} />
            Chairman, Pakistan Association of Tour Operators (PATO)
          </li>
        </ul>

        <dl className={s.contact}>
          <div><dt>Ph:</dt><dd><a href={`tel:${CONTACT.phone.tel}`}>0092-51-2202886</a></dd></div>
          <div><dt>Cell:</dt><dd><a href={`tel:${CONTACT.mobile.tel}`}>0092-300-8509816</a></dd></div>
          <div><dt>Email:</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
          <div><dd><Link href="/">www.himalayanholidays.com.pk</Link></dd></div>
        </dl>
      </div>

      <div className={s.side}>
        <a className={s.pato} href="https://www.pato.org.pk/" target="_blank" rel="noopener">
          <Image src="/founder/pato-emblem.png" alt="" width={360} height={330} sizes="110px" />
          <strong>PATO</strong>
          <span>Pakistan Association<br />of Tour Operators</span>
        </a>
        <a className={s.qr} href={PATO_URL} target="_blank" rel="noopener">
          <Image src="/founder/pato-qr.png" alt={`QR code linking to ${PATO_URL}`} width={660} height={660} sizes="150px" />
          <b>Scan for PATO details</b>
          <small>{PATO_URL}</small>
        </a>
      </div>
    </div>
  );
}
