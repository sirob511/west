# Intellectual property & branding risk review

Prepared 2026-11-30 as an engineering-side review. **This is not legal advice and is not legal clearance.** Items marked **OWNER** need a decision or review by the site owner, ideally with a trademark attorney.

## Redesign update — 2026-11-30

The owner has specified independent destination-guide branding with no Cubs logos or mascots in site identity, while allowing properly licensed documentary photographs containing real venue signage. The redesign follows that direction. The current header uses an original sun mark; the palette is forest green, ivory and clay. Original generated illustrations contain no club marks. See ASSET-PROVENANCE.md for photo creators, source URLs, licenses and generation records.

Booking destinations are now centralized and affiliate-ready, with all current links still direct to official providers. Setting a genuine partner URL and affiliate flag enables visible commission disclosures and sponsored link attributes. The earlier blanket exclusions of photographs, player imagery in documentary scenes and future affiliate links are superseded by the owner’s instructions. This update records implementation choices; it is not legal clearance.

The original review below is retained for context; its descriptions of the old logo, palette and artwork are historical.

## Original summary

| # | Item | Risk | Status / mitigation |
|---|---|---|---|
| 1 | **Domain and brand name "Wrigleyville West"** | **High: OWNER** | "Wrigley" and "Wrigleyville" are closely associated with the Cubs and Wrigley Field. "Wrigleyville West" is also used commercially in the names of two Marriott-branded hotels. We did not search trademark registrations (USPTO TESS, state filings). Using it as the site's brand, rather than only to describe the place, needs legal review before launch. Fallback: keep the domain but brand the site in a more descriptive way (for example, "A Visitor's Guide to Wrigleyville West"). |
| 2 | Independence disclosure | Low | Shown in the footer on every page, on About and in Legal, and in `llms.txt`. |
| 3 | Logo and wordmark | Low | Original badge with no letters, no "C", no bullseye and no team colors (the navy is a desaturated night blue, the red a muted brick). Do not add a "W" monogram in a circle, which could invite comparison with team marks. |
| 4 | Color palette | Low–Medium | Red, blue and cream evoke baseball generally. The palette is led by desert tones (sand, terracotta, sunset), and blue is used only as a background band. Don't drift toward royal blue `#0E3386` plus red `#CC3433`. |
| 5 | Hero illustration | Low | A generic ballpark. No signage, logos, uniforms or sponsor marks. The scoreboard is blank. Labeled as artistic. |
| 6 | Naming the "Budweiser Rooftop" and "Sloan Park" | Low | Factual names used to describe real places (nominative use). No logos. |
| 7 | Mention of the "Wrigley Field marquee" replica | Low | Described in text only, not illustrated. Keep it that way. |
| 8 | Ballpark plan with gates | Low–Medium | Built from OSM geometry, not traced from the club's seating charts or maps. Gate markers are approximate and labeled. |
| 9 | Schedule data from the MLB Stats API | Medium: **OWNER** | We store and display factual schedule fields. MLB's terms for its data feeds restrict some uses. Consider entering the season schedule by hand from the public schedule page each year, or reviewing the terms. The pipeline is optional. |
| 10 | Seating area names and policy content | Low | Paraphrased in our own words, sourced, and labeled with the season. No copied paragraphs. |
| 11 | Player names | Low | None used in v1. Avoid player imagery entirely. |
| 12 | Hotel names | Low | Factual and descriptive. No hotel logos. No affiliate links. |
| 13 | Structured data | Low | No `Organization` markup claims to be the Cubs or Sloan Park. `StadiumOrArena` describes the venue factually. `SportsEvent` entries list the Cubs only as a team name. |
| 14 | OpenStreetMap | Low | Attribution shown wherever maps appear, plus the footer and Legal. Raw extracts are not redistributed. |
| 15 | Vercel Web Analytics | Low | Disclosed on `/legal#privacy`. Vercel describes it as using no third-party cookies. |

## Owner action items

1. Trademark and legal review of the domain and brand name (#1). This blocks launch.
2. Decide on the MLB data pipeline (#9).
3. Provide a corrections and contact email (`site.contactEmail`).
4. Confirm the legal page's terms and privacy text with counsel if the site will monetize later.
