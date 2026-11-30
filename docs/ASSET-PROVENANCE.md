# Asset provenance manifest

Updated 2026-11-30 for the destination-guide redesign. Illustrated scenes are AI-generated original compositions; documentary photographs are separately licensed and credited. Real venue signage within a photograph is not used as site branding. No photographer or venue endorsement is implied.

| Asset | Origin | License / credits | Treatment |
|---|---|---|---|
| `public/illustrations/mesa-field-guide.webp` | OpenAI image generation, created for this guide | AI-generated illustration; not a documentary photograph | Converted to WebP, 1942 × 809. Visible label: illustrated impression, not to scale. No team marks in artwork. |
| `public/illustrations/mesa-scenes.webp` | OpenAI image generation, created for this guide | AI-generated illustration | Four scenes: ballpark seats, park lake, hotel courtyard, patio dining. 1536 × 1024; CSS clips quadrants. Generic destination impressions, not depictions of specific amenities. |
| `public/photos/sloan-park-2023.webp` | [Sloan Park during Spring Training (2023)](https://commons.wikimedia.org/wiki/File:Sloan_Park_during_Spring_Training_(2023).jpg), Chew, March 23, 2023 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Creator, source and license linked in every figure caption. | Resized and converted to WebP; display crops vary. Credit includes “resized / cropped.” |
| `public/photos/riverview-lake-2024.webp` | [PXL_20240126_224851829](https://www.flickr.com/photos/13769222@N02/53489870776), Max, January 26, 2024 | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), verified on original Flickr page. Creator, original source and license linked in every figure caption. | Cropped WebP retrieved from the [attributed Riverview Lake article](https://outdoorsadventures4u.com/2026/11/11/riverview-lake-fishing-mesa-parking-shore-access/), whose download was available when Flickr image requests were rate-limited. Original licensing verified separately. |
| `src/components/brand/Wordmark.tsx`, `src/app/icon.svg`, `src/app/apple-icon.png` | Original sun line drawing and typographic lockup | Original site branding; Fraunces/DM Sans fonts under OFL | No club logos or mascots. Apple icon rendered by `scripts/build-art.mjs`. |
| `public/og/wrigleyville-west.png` | Rendered from the guide artwork and branding by `scripts/build-art.mjs` | Same provenance as components above | Social card, 1200 × 630. |
| `public/fonts/dm-sans.woff2` | DM Sans, copied from the local Osaka reference project | SIL Open Font License 1.1; full notice in `public/fonts/dmsans-OFL.txt` | Locally hosted via `next/font/local`. |
| Fraunces | Google Fonts via `next/font/google` | SIL Open Font License 1.1 | Self-hosted build output. |
| `public/maps/wrigleyville-west-base.svg`, `public/maps/sloan-park-plan.svg` | `scripts/build-map.mjs` from OpenStreetMap data, fetched November 30, 2026 | [© OpenStreetMap contributors, ODbL](https://www.openstreetmap.org/copyright) | Produced Works. Attribution beside maps and on the legal page. Raw data extracts are gitignored. |
| Seat comparison diagram, category icons | Original code-drawn SVG | Original | Seating diagram is schematic, not an official chart or shade simulation. |
| `src/data/routes.json` | OSM walking graph; OSRM one-time driving calculations | OSM attribution; [OSRM](https://project-osrm.org/) | Estimates, not live traffic or timed walks. |
| `src/data/schedule-2027.json` | Existing MLB Stats API pipeline | Factual dates, opponents and venues; source linked | Existing pipeline retained. No official graphics or logos copied. |

## Image-generation briefs

Tool: OpenAI `imagegen`, generation mode. No reference photographs were used to claim documentary accuracy. These are brief summaries of the generation direction, rather than a verbatim request log.

- **Mesa field-guide panorama:** richly painted editorial travel illustration of an Arizona spring-training destination; green ballpark, palms, lake, ochre architecture and desert mountains; warm gouache/screenprint texture; sophisticated forest-green, coral, golden and cream palette; wide composition; no text, team logos or mascots.
- **Four scene collection:** coordinated editorial paintings of a ballpark seating view, park lakeside walk, hotel courtyard and pool, and inviting patio dining; clear four-quadrant composition; same warm Arizona palette and painterly character; no logos or text.

Legacy code-drawn `HeroPanorama`, `Vignette`, `Badge` and older generated SVG artwork remain in the repository but no longer define the redesigned page layouts. The previous statement that this project used no AI generation or photographs is superseded by this manifest.
