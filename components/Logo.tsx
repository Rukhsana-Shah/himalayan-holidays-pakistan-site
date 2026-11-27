import Image from 'next/image';
import Link from 'next/link';

/**
 * Himalayan Holidays (Pvt) Ltd logo, from the company's artwork (public/logo/).
 * logo-light.png has a white peak for dark backgrounds (hero header, footer);
 * logo-dark.png has a teal peak and is swapped in on the white scrolled header (see globals.css).
 */
export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Himalayan Holidays Pakistan — Home">
      <Image className="logo-light" src="/logo/logo-light.png" alt="" width={480} height={365} priority />
      <Image className="logo-dark" src="/logo/logo-dark.png" alt="" width={480} height={365} />
    </Link>
  );
}
