'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { NAV, PLAN_TRIP } from '@/lib/data';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header id="header" className={scrolled ? 'scrolled' : undefined}>
      <div className="container nav">
        <Logo />
        <ul className={`nav-links${open ? ' open' : ''}`} id="navLinks">
          {NAV.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={active ? 'active' : undefined}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            );
          })}
          <li className="nav-cta">
            <Link
              href={PLAN_TRIP.href}
              className="btn btn-gold"
              aria-current={isActive(PLAN_TRIP.href) ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {PLAN_TRIP.label}
            </Link>
          </li>
        </ul>
        <button
          className="hamburger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen(o => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
