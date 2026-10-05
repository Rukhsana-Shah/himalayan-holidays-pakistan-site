# Himalayan Holidays Pakistan

Website for Himalayan Holidays — tours, treks, expeditions and corporate outdoor events in Pakistan. Built with Next.js (App Router, TypeScript).

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages are statically generated)
npm start
```

## Structure

| Path | What |
|---|---|
| `lib/data.ts` | Site content — programs, regions, services, photos, contact details |
| `lib/destinations.ts` | The 30 destination guides (Skardu, Hunza, Lahore, Quetta…) |
| `app/` | Routes: `/`, `/why-us`, `/programs`, `/programs/[slug]`, `/destinations`, `/destinations/[slug]`, `/services`, `/about-pakistan`, `/company-profile`, `/gallery`, `/contact` |
| `app/globals.css` | Shared styles (header, footer, buttons, cards, page hero) |
| `*.module.css` | Page/component-specific styles |
| `components/` | Header, Footer, PageHero, Cta and the interactive client components (region tabs, program filter, gallery lightbox, contact form) |
| `public/images/` | Photos |
| `legacy/` | The previous static HTML version, kept for reference |

## Common edits

- **Add a program page:** add an entry to `PROGRAM_DETAILS` in `lib/data.ts` and give the program a matching `slug` in `PROGRAMS`. The page at `/programs/<slug>` is generated automatically.
- **Add or edit a destination:** edit `DESTINATIONS` in `lib/destinations.ts`. `image` is its photo (`public/images/himalayan/dest-<slug>.jpg`, used on its card and page header; otherwise the region's photo is used) and `photo` holds the credit shown on the page — the current photos are from Wikimedia Commons and their licenses require it. `programs` lists related programs.
- **Old URLs:** `next.config.ts` permanently redirects the old `.html` page names (e.g. `/programs.html`, `/northern_skarduvalley.html`) to the new routes.
- **Contact form:** there is no backend yet — submitting opens the visitor's email app with the enquiry pre-filled.
