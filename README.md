# WrigleyvilleWest.org

An independent, illustrated visitor guide to Wrigleyville West, the neighborhood around Sloan Park in Mesa, Arizona, where the Chicago Cubs hold spring training.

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
npm run qa:guide -- http://localhost:3000   # responsive layouts and trip-planning interactions
```

## Deploying on Vercel

1. Import the repository into Vercel. The Next.js preset needs no extra settings and no environment variables.
2. In the Vercel project, open **Analytics → Enable** to switch on Web Analytics. The `<Analytics />` component is already in the root layout. It only sends data from Vercel deployments, so local servers show a harmless 404 for `/_vercel/insights/script.js`.
3. Add the `wrigleyvillewest.org` domain. `site.url` in `src/data/site.ts` is the canonical origin used for metadata, the sitemap and JSON-LD.
4. `robots.txt` disallows everything unless `VERCEL_ENV === "production"`, so preview deployments are never indexed.

See [docs/LAUNCH-CHECKLIST.md](docs/LAUNCH-CHECKLIST.md) before going live.

## Where things live

| Path | What |
|---|---|
| `src/app/` | Routes: `/`, `/neighborhood`, `/sloan-park`, `/spring-training`, `/spring-training/2027`, `/plan-your-visit`, `/history`, `/about`, `/sources`, `/legal`, plus `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, the `.ics` calendar, icons and the manifest |
| `src/data/` | **All content data**, kept separate from presentation: `places.json`, `schedule-2027.json` (generated), `routes.json` (generated), `booking.ts` (provider URLs and affiliate flags), `sloan-park.ts` (facts, seating, policies), `history.ts`, `sources.ts` (source registry), `site.ts` |
| `src/components/` | UI: `brand/`, `illustrations/`, `map/`, `schedule/`, `ballpark/`, `guide/` (day plans and packing), `history/`, `home/`, `layout/`, `ui/` |
| `src/lib/` | Map projection and place helpers, the metadata helper, and the llms.txt builders |
| `scripts/` | Data and art pipelines (below) |
| `public/maps/` | Generated OpenStreetMap SVGs |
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
```

### Updating for a new season

1. Add the new season's schedule script output, for example `schedule-2028.json`, and a matching `/spring-training/2028` route. Keep `/spring-training` evergreen.
2. Re-check the club's A–Z guide and update `src/data/sloan-park.ts` and `POLICY_SEASON`.
3. Update `checked` dates in `src/data/sources.ts`, and `site.lastReviewed`.
4. Run `npm run build && npm start` and `npm run qa`.

## Editorial rules (short version)

- Every fact traces to an entry in `src/data/sources.ts`. Show `<SourceRefs>` next to it.
- Never invent businesses, distances, prices, shade or player access. If something can't be verified, leave it out or label it.
- Policies say which season they apply to. Schedule times are provisional until the club confirms them.
- Original branding only: no Cubs logos or mascots in the header, icons or illustrations. Licensed documentary photographs may include actual venue signage in context. Keep creator, source, license and crop credits visible. See [docs/ASSET-PROVENANCE.md](docs/ASSET-PROVENANCE.md).

## Destination-guide redesign

The site starts with decisions a visiting family needs to make: game dates, a home base, car or no car, practice and autographs, and time between games. History is an optional footer destination. The neighborhood map retains its geographic data and category filters, with photographs and illustrated place notes. It is an orientation guide; directions open an external map.

Fraunces and DM Sans, a forest-green/ivory palette, original painted artwork and licensed local photographs replace the scorecard-style document layouts. `TripPlanner` offers three suggested days; `SeatFinder` compares broad seating preferences, not exact rows or simulated shade. The packing checklist is temporary state and resets on reload.

## Booking and future affiliates

`src/data/booking.ts` is the single source for hotel and ticket destinations. All entries currently go directly to official providers and have `affiliate: false`. No commercial account, partner ID, rate, availability feed or conversion tracking is configured.

To activate an approved partner, replace its destination with the actual partner URL and set `affiliate: true`. Every `BookingLink` then displays a nearby commission disclosure and adds `rel="sponsored noopener"`; grouped sections also display `BookingDisclosure`. The map, hotel comparison, homepage and ticket links share this configuration. Keep recommendations grounded in visitor fit, and confirm terms before changing the disclosure text. Transport and activities can use the same pattern once real partners are selected.
