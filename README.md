# WrigleyvilleWest.org

An independent, illustrated spring training guide for Cubs fans visiting Wrigleyville West in Mesa, Arizona.

**Wikipedia tells you what Sloan Park is. Google Maps tells you where it is. This website tells you how to have an amazing Cubs spring training vacation.** Read [the product north star](docs/PRODUCT-NORTH-STAR.md) before changing the experience.

> WrigleyvilleWest.org is an independent visitor guide to Wrigleyville West in Mesa, Arizona. This website is not affiliated with, sponsored by, or endorsed by the Chicago Cubs, Major League Baseball, or Sloan Park.

## Stack

- **Next.js 16** (App Router, Cache Components, Partial Prefetching) with **TypeScript**
- **Tailwind CSS v4**. The design tokens are in `src/app/globals.css`.
- **Vercel** hosting, with **Vercel Web Analytics** (`@vercel/analytics`, mounted in `src/app/layout.tsx`)
- No database, CMS, auth or paid APIs. Every route is prerendered as static content.
- Maps are built at build time from OpenStreetMap data and rendered as static SVG. There are no map tiles and no map API keys.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
npm run qa -- http://localhost:3000   # accessibility, headings, links, keyboard map
npm run qa:guide -- http://localhost:3000   # responsive layouts, guide interactions and reading without JavaScript
```

## Deploying on Vercel

1. Import the repository into Vercel. The Next.js preset needs no extra settings and no environment variables.
2. In the Vercel project, open **Analytics → Enable** to switch on Web Analytics. The `<Analytics />` component is already in the root layout. It only sends data from Vercel deployments, so local servers show a harmless 404 for `/_vercel/insights/script.js`.
3. Add the `wrigleyvillewest.org` domain. `site.url` in `src/data/site.ts` is the canonical origin used for metadata, the sitemap and JSON-LD.
4. `robots.txt` disallows everything when Vercel identifies a non-production environment. Production and standalone deployments allow crawling.

See [docs/LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md) before going live.

## Where things live

| Path | What |
|---|---|
| `src/app/` | Retired `/my-trip` redirects home; discovery `/experiences`; answer-first guides `/do-you-need-a-car`, `/where-to-stay`, `/watch-practice`, `/autographs`, `/gear`, `/food-and-drink`, `/beyond-baseball`, `/spring-training-with-a-dog`; existing destination, ballpark, schedule and reference pages; sitemap, robots, llms text and calendar routes |
| `src/data/` | **All content data**, kept separate from presentation: `places.json`, `schedule-2027.json` (generated), `routes.json` (generated), `booking.ts` (provider URLs and affiliate flags), `sloan-park.ts` (facts, seating, policies), `history.ts`, `sources.ts` (source registry), `site.ts` |
| `src/components/` | UI: `planner/` (retired, not mounted), `guide/` (experience cards, hotel shortlist, packing), `brand/`, `illustrations/`, `map/`, `schedule/`, `ballpark/`, `history/`, `home/`, `layout/`, `ui/` |
| `src/lib/` | Legacy trip helpers, map projection and place helpers, metadata and llms.txt builders |
| `scripts/` | Data and art pipelines (below) |
| `public/maps/` | Generated OpenStreetMap SVGs |
| `public/downloads/` | Legacy destination map PDF (not promoted in the guide) |
| `public/illustrations/`, `public/photos/`, `public/og/` | Original generated illustrations, credited documentary photos and social card |
| `docs/` | Spec, roadmap, provenance, IP review, research notes, launch checklist |

## Data pipelines

All raw downloads go to `data-raw/`, which is gitignored. Generated outputs are committed.

```bash
npm run data:osm        # Overpass API → data-raw/osm-wrigleyville-west.json
npm run data:map        # → public/maps/*.svg, src/data/map-frame.json, ballpark-frame.json
npm run data:schedule   # MLB Stats API → src/data/schedule-2027.json (+ teams/venues raw)
npm run data:routes     # walking (OSM graph) + driving (OSRM) estimates → src/data/routes.json
npm run art -- http://localhost:3000   # with dev server running: OG image and apple icon
npm run map:pdf -- http://localhost:3000   # destination map and facilities key PDF
```

### Updating for a new season

1. Add the new season's schedule script output, for example `schedule-2028.json`, and a matching `/spring-training/2028` route. Keep `/spring-training` evergreen.
2. Re-check the club's A–Z guide and update `src/data/sloan-park.ts` and `POLICY_SEASON`.
3. Update `checked` dates in `src/data/sources.ts`, and `site.lastReviewed`.
4. Update the home-opener link, season status, calendar feed, metadata, sitemap and internal year links. The home-opener date comes from the schedule data.
5. Run the production build, accessibility checks and guide interaction checks.

## Editorial rules (short version)

- Every fact traces to an entry in `src/data/sources.ts`. Show `<SourceRefs>` next to it.
- Never invent businesses, distances, prices, shade or player access. If something can't be verified, leave it out or label it.
- Policies say which season they apply to. Schedule times are provisional until the club confirms them.
- Original branding only: no Cubs logos or mascots in the header, icons or illustrations. Licensed documentary photographs may include actual venue signage in context. Keep creator, source, license and crop credits visible. See [docs/ASSET-PROVENANCE.md](docs/ASSET-PROVENANCE.md).

## Illustrated guide redesign

The homepage opens directly with illustrated experiences. The main reading paths are game day, practice, autographs, nearby hotels, food, and the neighborhood. Short answers precede maps and practical detail. Native disclosures hold secondary information. No trip-builder CTAs or map-directory controls appear on guide pages; `/my-trip` permanently redirects to the guide.

The watercolor orientation map is a static WebP based on the existing OSM geometry, with accessible HTML links and street names. No pan/zoom library, external map runtime, or storage is required to read the guide. The core pages and mobile menu work without JavaScript. See `docs/ASSET-PROVENANCE.md` for the map source and generation prompt.

Run `npm run qa:guide -- http://localhost:3000` for reading paths, responsive layout, schedule/seat controls, old URL redirects, and JavaScript-disabled checks. `QA_BROWSER=firefox` or `QA_BROWSER=webkit` selects another installed Playwright engine. `npm run qa` checks accessibility and internal links.

## Search and current-season updates

The small initial GSC sample points toward 2027 dates and game schedules. Keep the schedule answer-first, connect it to the current-season status page, and retain focused rental-car and dog-travel guides. A few impressions are directional evidence, not proof of a niche’s search volume.

`src/data/spring-status.ts` owns the dated status shown in the global notice and schedule. The internal `/spring-training/2027/updates` page is an editorial roundup, not an automatic news feed. Before changing it, verify official MLB/club announcements and independent reporting, update the visible date and source registry, and keep the Article schema and sitemap dates aligned. Never advance freshness dates merely because a build ran. Check practice access, schedule copy and the calendar feed when the labor status changes.

`src/data/guide-pages.ts` keeps each guide’s title, description, canonical and social metadata aligned with the sitemap and AI-readable page list. FAQs describe visible answers; the away-game guide lists the nine stadiums in its structured data. The updates page has Article data with separate publication and verification dates. Dates, prices and policies carry their applicable season; the parking budget is explicitly 2026 guidance until 2027 rates are verified. See [SEO metadata maintenance](docs/SEO-METADATA.md) and run `npm run qa:seo -- http://localhost:3000` against a running production build before publishing.

## Booking and future affiliates

`src/data/booking.ts` is the single source for hotel and ticket destinations. All entries currently go directly to official providers and have `affiliate: false`. No commercial account, partner ID, rate, availability feed or conversion tracking is configured.

To activate an approved partner, replace its destination with the actual partner URL and set `affiliate: true`. Every `BookingLink` then displays a nearby commission disclosure and adds `rel="sponsored noopener noreferrer"`; grouped sections also display `BookingDisclosure`. External websites open in new tabs. The hotel comparison and ticket links share this configuration. Keep recommendations grounded in visitor fit, and confirm terms before changing the disclosure text. Transport and activities can use the same pattern once real partners are selected.
