import Link from 'next/link';

export function LogoMark() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M3 38 L17 18 L23 26 L30 12 L45 38" />
      <path d="M26 20 L30 24 L34 20" />
      <path d="M8 42 H40" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Himalayan Holidays Pakistan — Home">
      <LogoMark />
      <span><strong>Himalayan Holidays</strong><small>Pakistan</small></span>
    </Link>
  );
}
