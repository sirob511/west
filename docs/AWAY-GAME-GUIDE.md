# Away-game guide provenance

## Driving estimates

Verified December 2, 2026 against the public [OSRM route service](https://project-osrm.org/docs/v5.24.0/api/#route-service). All nine away-ballpark results still round to the values in `src/data/routes.json`; the route data and `scripts/build-routes.mjs` remain unchanged.

- Origin: Sloan Park's MLB venue coordinate, latitude `33.43081`, longitude `-111.882`. OSRM snaps this point about 80 metres west to North Clark Street, at `33.430817, -111.882863`.
- Destinations: each ballpark's MLB venue coordinate. OSRM snaps these points 62–147 metres to adjoining stadium roads or parking approaches. These are estimates between ballpark areas, not promises of arrival at a specific parking entrance or gate.
- Routing uses OpenStreetMap roads without live traffic. Estimates exclude parking queues, finding a space, walking to the gate and entry screening. Game-day traffic and rush hour can add time.
- Displayed minutes are rounded to the nearest five, with a five-minute minimum. Miles are rounded to the nearest whole mile. Present times as approximate; do not invent traffic ranges from the routing result.
- Each request used `https://router.project-osrm.org/route/v1/driving/-111.882,33.43081;{destinationLongitude},{destinationLatitude}?overview=false`.

Raw results below retain two decimal places for audit purposes. The route service's distance is converted from metres to miles using `1609.34`, and duration from seconds to minutes.

| Ballpark | Venue ID | Destination latitude, longitude | Raw miles | Raw minutes | Display miles | Display minutes |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Hohokam Stadium | 2507 | `33.43831, -111.82973` | 3.73 | 8.24 | 4 | 10 |
| Scottsdale Stadium | 2532 | `33.48869, -111.92099` | 6.44 | 11.11 | 6 | 10 |
| Tempe Diablo Stadium | 2500 | `33.40092, -111.9707` | 9.21 | 16.43 | 9 | 15 |
| Salt River Fields at Talking Stick | 4249 | `33.54523, -111.88552` | 9.56 | 17.06 | 10 | 15 |
| American Family Fields of Phoenix | 2518 | `33.49202, -112.1727` | 20.72 | 28.94 | 21 | 30 |
| Camelback Ranch | 3809 | `33.51434, -112.29612` | 29.40 | 39.24 | 29 | 40 |
| Goodyear Ballpark | 3834 | `33.42892, -112.39027` | 33.45 | 43.83 | 33 | 45 |
| Peoria Stadium | 2530 | `33.63187, -112.23359` | 29.30 | 46.80 | 29 | 45 |
| Surprise Stadium | 2603 | `33.62762, -112.37849` | 41.67 | 58.29 | 42 | 60 |

## Teams and venues

The official [MLB Stats API 2027 team and spring-venue response](https://statsapi.mlb.com/api/v1/teams?sportId=1&season=2027&hydrate=springVenue(location),springLeague) was checked on the same date. All 15 Cactus League teams, their ten spring venue IDs (including Sloan Park), venue names, cities and coordinates match `src/data/routes.json` and the existing stored MLB response.

This document records internal verification. The public guide should explain the estimate's scope beside the travel times, without adding routine checked-date notes.

## Artwork and presentation

The guide keeps its existing `/spring-training` URL and `#cactus-league` anchor. Menu and footer call it **Away-game ballparks**. The schedule, practice and status pages retain their dedicated purposes.

Cards lead with official team logos and names, followed by smaller ballpark names, locations, brief facts, addresses and driving directions. Approximate driving times stay at the upper right at every screen size. The owner confirmed permission to use official logos on December 2, 2026 and requested logo markers instead of numbers on this guide. Shared ballparks show both teams in their marker and card; the Cubs logo identifies Sloan Park as the starting point. Card headings and footers no longer link to ballpark-info pages. Official venue URLs remain in the source registry and structured data. See `docs/ASSET-PROVENANCE.md` for the logo sources.

The regional locator uses a north-up OpenStreetMap tile reference cropped to the Web Mercator bounds in `src/data/away-map.json`. The reference was assembled from OSM Standard tiles at zoom 11, x=384–388 and y=820–822, then cropped at left=87/top=43 to 961×620 pixels and resized to 1400×900. Tile URL template: `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. The same projection supplies exact venue-marker positions in HTML, independent of the artwork. The watercolor simplifies road and terrain styling; it is a regional locator, not turn-by-turn navigation. Individual directions links specify Sloan Park as the origin and the named stadium's postal address as the destination.

Final asset: `public/illustrations/cactus-league-watercolor.webp` (1400 × 900). Created with the built-in OpenAI image-generation tool from the OSM reference, then resized and encoded as WebP. Original generated image retained at `/home/boris/.codex/generated_images/01a23870-ebdd-7640-92a7-f4c438ac898c/exec-aa2c4f4b-5ebb-4e92-853f-1a19a52a30e3.png`. Attribution is visible beside the map and on `/sources#away-ballparks`.

Generation prompt:

> Use case: style-transfer. Edit the attached verified OpenStreetMap regional map into a refined watercolor locator map for an independent Cubs spring-training field guide. Preserve EXACT crop, north-up view, aspect ratio, geographic geometry and relative positions. Output landscape 1400 by 900 proportions. Keep every main freeway path and interchange in its exact location, the Salt River alignment, the real desert preserve/mountain areas, the city grid footprint and Sky Harbor runway position. Simplify minor streets into delicate fine lines. Paint soft warm ivory watercolor paper, pale sand and muted sage urban blocks, subtle ochre desert hills and soft dusty blue river, restrained terracotta/gold main roads with pale edges. Elegant hand-painted cartographic illustration, gentle watercolor texture with legible road shapes at small size. REMOVE ALL text, letters, numbers, labels, road shields, symbols and icons. No city names, no title, no compass, no pins, no baseball stadium drawings, no invented landmarks, no decorative border. No perspective tilt. Do not recenter, stretch, crop or change the road network: exact positional alignment with reference is critical for separately overlaid geographic markers. This image is only the map background; labels and markers are added in application code.
