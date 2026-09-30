'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { NAV } from '@/lib/data';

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

  const isActive = (href: string) => href !== '/' && !href.includes('#') && pathname.startsWith(href);

  return (
    <header id="header" className={scrolled ? 'scrolled' : undefined}>
      <div className="container nav">
        <Logo />
        <ul className={`nav-links${open ? ' open' : ''}`} id="navLinks">
          {NAV.map(({ href, label, anchor }) => {
            const active = isActive(href);
            const props = {
              className: active ? 'active' : undefined,
              'aria-current': active ? ('page' as const) : undefined,
              onClick: () => setOpen(false),
            };
            return (
              <li key={href}>
                {anchor ? <a href={href} {...props}>{label}</a> : <Link href={href} {...props}>{label}</Link>}
              </li>
            );
          })}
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
