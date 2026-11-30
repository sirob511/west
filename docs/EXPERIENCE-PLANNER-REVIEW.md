# Experience planner implementation review

Reviewed November 30, 2026.

The product direction and rental-car answer hierarchy are recorded in [PRODUCT-NORTH-STAR.md](PRODUCT-NORTH-STAR.md). The implementation replaces the homepage and planning hub, introduces dedicated experience guides, and adds a working two-to-five-day trip planner with local saving, share URLs and printing.

## Verification

- `npm run build`, `npm run lint` and `npm run typecheck`: passed.
- `npm run qa`: 20 routes at desktop and mobile widths, accessibility checks, headings, internal links, external-link behavior and keyboard map interaction passed. No axe violations were reported on the reviewed pages.
- `npm run qa:guide`: responsive layouts checked at 1440, 768, 390 and 320 pixels. Trip planning, experience saving, sharing, schedule matching, invalid inputs, printing, PDF download, seats, packing, map selection, calendar download and mobile navigation passed.
- The interaction suite was repeated against the production build, including blocked storage, denied clipboard access, corrupted saved data and split-squad choices. Passed.
- Production smoke check: 21 pages returned successful responses with one primary heading; public page canonical metadata, unknown-route 404, sitemap and AI-readable guide links passed.
- The two-page A3 landscape destination map was rendered and visually reviewed, including the facilities key, attribution and estimate qualifications.
- The final dog artwork was reviewed in desktop and mobile page layouts. It uses a plain cap and a baseball beside the bowl, with no team marks.

## Operational notes

Trip choices are stored in the visitor's browser. Sharing deliberately includes dates and preferences in the URL. The planner offers suggested days; it does not make reservations or guarantee practice access or autographs.

The current season is 2027. Schedule times, practice access, pet rules and hotel terms need ongoing review. The README identifies the season-specific files and rebuild commands.

Booking destinations remain official provider links. Affiliate flags are currently off; approved partner URLs and disclosures can be enabled in `src/data/booking.ts`.

Real place photographs establish the destination's appearance. Generated scenic depictions are retired; original object illustrations support the editorial design. Photography licenses, contextual venue signage, original artwork and exact generation prompts are documented in [ASSET-PROVENANCE.md](ASSET-PROVENANCE.md).
