import type { NextConfig } from 'next';
import { PROGRAMS, PROGRAM_DETAILS } from './lib/data';
import { DESTINATIONS } from './lib/destinations';

// Old static-site URLs (and the live site's page names) → new routes
const legacyPages: Record<string, string> = {
  'tourism_home.html': '/',
  'index.html': '/',
  'whyus.html': '/why-us',
  'programs.html': '/programs',
  'k2_base_camp.html': '/programs/k2-base-camp',
  'services.html': '/services',
  'about_pakistan.html': '/about-pakistan',
  'company_profile.html': '/company-profile',
  'CompanyProfile.html': '/company-profile',
  'gallery.html': '/gallery',
  'contactus.html': '/contact',
  ...Object.fromEntries(PROGRAMS.filter(p => p.slug && p.livePage && PROGRAM_DETAILS[p.slug]).map(p => [p.livePage, `/programs/${p.slug}`])),
  ...Object.fromEntries(DESTINATIONS.map(d => [d.legacyPage, `/destinations/${d.slug}`])),
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(legacyPages).map(([file, destination]) => ({
      source: `/${file}`,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
