import Link from 'next/link';
import s from './MobileEnquireBar.module.css';

/** Enquiry button pinned to the bottom of the screen on phones, for long detail pages. */
export default function MobileEnquireBar({ href, label }: { href: string; label: string }) {
  return (
    <>
      <div className={s.bar}>
        <Link className="btn btn-gold" href={href}>{label}</Link>
      </div>
      <div className={s.spacer} aria-hidden="true" />
    </>
  );
}
