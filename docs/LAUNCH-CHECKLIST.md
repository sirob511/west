# Launch checklist

## Blocking (owner)

- [ ] Trademark and legal review of the domain and brand name. See IP-RISK-REVIEW #1.
- [ ] Decide on the MLB Stats API data use. See IP-RISK-REVIEW #9.
- [ ] Set `site.contactEmail` in `src/data/site.ts` for corrections. The About page shows a placeholder sentence until it's set.

## Vercel

- [ ] Import the repo, using the Next.js preset.
- [ ] Enable **Web Analytics** in the project dashboard.
- [ ] Add the `wrigleyvillewest.org` domain, plus a `www` redirect to the apex.
- [ ] Check that production `robots.txt` allows crawling and previews disallow it (`VERCEL_ENV`).
- [ ] Optional: enable Speed Insights. It's not installed, so you'd need `@vercel/speed-insights` and a privacy-page update.

## Content freshness (before and during each season)

- [ ] Labor/lockout status, and the `LaborNotice` text.
- [ ] Confirmed game times (the provisional flag).
- [ ] 2027 A–Z guide policies, and `POLICY_SEASON`.
- [ ] `checked` dates in `sources.ts` and `site.lastReviewed`.

## Verified in the redesign (2026-11-30)

- `npm run build`: all 21 routes prerendered successfully.
- `npm run lint`, `npm run typecheck`: clean.
- `npm run qa -- http://localhost:3001`: zero axe violations on 10 pages at desktop (1440px) and mobile (390px); one h1 per page, 53 internal links/anchors checked, keyboard map selection passes.
- `npm run qa:guide -- http://localhost:3001`: seven main routes have no document overflow at 1440, 768, 390 and 320px. Day-plan selection, seat choices, packing, rule disclosures, category filtering/empty recovery, photos, hotel links, home-game filtering/calendar count, mobile menu and mobile place picker pass. No browser runtime errors.
- Production screenshots reviewed for desktop and mobile. A spacing issue between practice links was corrected after the review.
- Artwork, photographs and fonts have provenance/credits in ASSET-PROVENANCE.md. All booking destinations remain direct official-provider URLs with affiliate flags off.

No new Lighthouse scores were recorded for this redesign; the previous implementation’s scores are not evidence for the new design.

## Not verified here (needs doing on the deployed site)

- Real-device testing on iOS Safari and Android Chrome, outdoors in bright light.
- Vercel Analytics events arriving in the dashboard.
- Structured data in Google's Rich Results Test, using the production URL.
- External links. Several official sites (mlb.com, marriott.com) block automated checks, so check them by hand.
- Social card previews (Open Graph and Twitter) through each platform's debugger.
