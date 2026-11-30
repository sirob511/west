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

## Verified in this build (2026-11-30)

- `npm run build`: all 21 routes prerendered as static content.
- `npm run lint`, `npm run typecheck`: clean.
- `npm run qa` (axe-core, WCAG 2.0–2.2 A/AA plus best practices) on 10 pages at 1440px and 390px: 0 violations. One h1 per page. 61 internal links and anchors resolve. Map pins are keyboard-operable.
- Lighthouse 12 (mobile, simulated throttling, local `next start`): performance 88–92, accessibility 100, SEO 100, best practices 96. The only deduction is the analytics script 404 off Vercel.
- `.ics` calendar: times converted correctly to UTC, lines folded per RFC 5545.

## Not verified here (needs doing on the deployed site)

- Real-device testing on iOS Safari and Android Chrome, outdoors in bright light.
- Vercel Analytics events arriving in the dashboard.
- Structured data in Google's Rich Results Test, using the production URL.
- External links. Several official sites (mlb.com, marriott.com) block automated checks, so check them by hand.
- Social card previews (Open Graph and Twitter) through each platform's debugger.
