import Link from 'next/link';

/**
 * A round seal: a snow-capped Karakoram peak and its neighbour, the sun behind them and the
 * Indus at their feet. Ring and mountains follow the text colour, so the mark works on the
 * hero (white) and the scrolled header (teal); sun and river stay saffron.
 */
export function LogoMark() {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
      <circle cx="24" cy="24" r="22.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="32" cy="10.6" r="3.4" fill="var(--saffron)" />
      {/* Snow caps, split from the slopes below by a thin zigzag snow line */}
      <path d="M20 9 L24.67 16 L21.8 18.4 L19.2 15.6 L16.8 18.4 L14.44 16 Z" />
      <path d="M33 15.5 L36.13 19 L34.6 20.4 L33 18.8 L31.5 20.4 L29.82 19 Z" />
      <path d="M4.91 28 L12.7 18.2 L16.8 20.6 L19.2 17.8 L21.8 20.6 L26.13 18.2 L28 21 L31.5 22.4 L33 20.8 L34.6 22.4 L37.9 21 L43.27 27 A19.5 19.5 0 0 1 4.91 28 Z" />
      <path d="M9.5 34.5 C15 31.9 20 36.9 25.5 34.5 C30 32.6 34 35.1 38.5 33.7" fill="none" stroke="var(--saffron)" strokeWidth="2.2" strokeLinecap="round" />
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
