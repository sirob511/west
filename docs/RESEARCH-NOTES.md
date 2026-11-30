# Research notes, open questions and deliberate omissions

Research date: 2026-11-30. The structured source registry the site renders at `/sources` is in `src/data/sources.ts`. This file records judgment calls, conflicts and anything left out.

## Key findings that shaped the site

- **The "Wrigleyville West" district was never built as pitched.** In 2010 the Cubs proposed a Chicago-themed retail and entertainment district. In February 2011 they said it would wait until after the ballpark opened, "if it happens at all." What exists today is the ballpark, the complex, Riverview Park, the Sheraton (2015) and the Courtyard (2020), and the UNION office building nearby. The site tells this honestly instead of implying a bar district.
- **The 2027 schedule is published** (announced Sept. 4, 2026): 32 games, 17 at home, Feb. 19 to March 23. Start times are in MLB's data feed but the club hasn't confirmed them, so they're labeled provisional.
- **Labor risk:** the CBA expires Dec. 1, 2026, and a lockout is widely expected. The site shows a prominent notice wherever the schedule appears.
- **The Cubs' Sloan Park FAQ page is stale (around 2020)** and contradicts the 2026 A–Z guide (gate times, outside food). We use the A–Z guide and Transportation pages only.

## Conflicts and how we handled them

| Topic | Conflict | Decision |
|---|---|---|
| Cost | $84M (complex) or $99M (project) | Both shown, with the scope explained |
| Acreage | 140, 142 or 146 acres | Omitted |
| Field dimensions | 360/410/360 ft from secondary sources only; whether they "mirror Wrigley" is unverified | Omitted |
| Shade | 2014 claims of 60% and 90% shaded | Omitted. We use only the club's 2026 qualitative guidance. |
| Courtyard opening | Year 2020 confirmed by several sources; month unverified | "Built in 2020" |
| Sheraton meeting space | 30,000 or 34,000 sq ft | Shown as "a conference center" with no figure |
| Hyatt Place distance | The hotel says walkable; the computed route is about 1.5 mi | Shown with our computed walking time |
| ZIP for Sloan Park | 85201 (club) or 85288 (OSM address lookup) | Use 85201, the club's published address |

## Deliberately not published

- Parking prices. The club published none for 2026, and older figures are stale.
- Autograph policy. None is published. The etiquette on the site is labeled as our own advice.
- Ticket on-sale date. Reported as Dec. 4, 2026 at 10 a.m. MST, but we couldn't verify it on a primary source.
- 2027 report dates for pitchers and catchers. Not announced.
- Restaurant lists beyond the hotel venues and a general description of Mesa Riverview, because restaurants change too often to verify.
- A rooftop bar at the Sheraton. No source supports it, despite the brief's mention of "rooftop areas".
- Sunbelt Holdings' involvement. Not supported by any source.

## To verify periodically

- Splash pad hours and maintenance closures (City of Mesa page).
- Hotel restaurant names and hours (Marriott pages block automated fetching, so check by hand).
- Shuttle details for 2027 (Cubs Transportation page).
- UNION buildings 2–4 and other Riverview District proposals.
