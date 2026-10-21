import type { Metadata } from 'next';
import { Dancing_Script, Open_Sans } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const sans = Open_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-sans' });
const script = Dancing_Script({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-script' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.himalayanholidays.com.pk'),
  title: {
    default: 'Himalayan Holidays Pakistan — Tourism',
    template: '%s — Himalayan Holidays Pakistan',
  },
  description:
    'Himalayan Holidays Pakistan — tours, treks, mountaineering expeditions and corporate outdoor events across Punjab, Sindh, NWFP, Baluchistan and the Northern Areas since 1999.',
  keywords: [
    'himalayan holidays', 'K2', 'trekking in Pakistan', 'mountaineering in Pakistan', 'Hunza', 'Skardu',
    'Cholistan desert safari', 'Moenjodaro', 'Swat', 'Chitral Kalash', 'Karakoram Highway', 'corporate events Pakistan',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${script.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
