import { PROGRAMS, PROGRAM_DETAILS } from './data';
import { DESTINATIONS } from './destinations';

// Old static-site URLs (and the live site's page names) → new routes.
// The static build can't use next.config redirects, so app/[legacy]/route.ts writes a small
// redirect page for each of these.
export const LEGACY_PAGES: Record<string, string> = {
  'tourism_home.html': '/',
  'whyus.html': '/why-us',
  'programs.html': '/programs',
  'k2_base_camp.html': '/programs/k2-base-camp',
  'services.html': '/services',
  'about_pakistan.html': '/about-pakistan',
  'company_profile.html': '/company-profile',
  'CompanyProfile.html': '/company-profile',
  'gallery.html': '/',
  'contactus.html': '/contact',
  'contact.html': '/contact',
  'home.html': '/',
  'Responsible_Tourism_Awards.html': '/company-profile#award',
  'news-and-articles.html': '/company-profile',
  'GilgitHistory.html': '/destinations/gilgit-valley',
  // Event management section of the live site
  'about_event.html': '/corporate-events',
  'services_event.html': '/corporate-events#services',
  'team_event.html': '/corporate-events#team-building',
  'quality_event.html': '/corporate-events#quality',
  'references_event.html': '/corporate-events#clients',
  'pg_event.html': '/corporate-events',
  'polofestival_event.html': '/corporate-events',
  'ScavengerHunt.html': '/corporate-events#scavenger-hunt',
  'CorporateTeamBuildingOutcome.html': '/corporate-events#case-study',
  ...Object.fromEntries(PROGRAMS.filter(p => p.slug && p.livePage && PROGRAM_DETAILS[p.slug]).map(p => [p.livePage, `/programs/${p.slug}`])),
  ...Object.fromEntries(DESTINATIONS.map(d => [d.legacyPage, `/destinations/${d.slug}`])),
};
