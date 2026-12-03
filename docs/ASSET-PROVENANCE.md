# Asset provenance manifest

Active illustrations include original generated still lifes and credited watercolor adaptations described below. Documentary photographs are separately licensed and credited. Real venue signage within an image is not used as site branding. No photographer or venue endorsement is implied.

## Team logos in the away-game guide — December 2, 2026

The owner confirmed “I have permission to use official logos” and requested logos in place of numbered map hotspots and ballpark cards. This records the owner's representation; no licensing document was supplied or independently reviewed. The marks identify teams at their spring ballparks in `/spring-training`, including the Cubs at Sloan Park, and are not used as this site's identity.

The 15 unchanged SVGs in `public/team-logos/` were downloaded from MLB's official static asset service, `https://www.mlbstatic.com/team-logos/{teamId}.svg`. The IDs and team names match the stored MLB Stats API 2027 team response. `src/data/team-logos.ts` maps names to assets: Angels 108, Diamondbacks 109, Cubs 112, Reds 113, Guardians 114, Rockies 115, Royals 118, Dodgers 119, Athletics 133, Padres 135, Mariners 136, Giants 137, Rangers 140, White Sox 145 and Brewers 158. Artwork is scaled proportionally without recoloring or cropping. MLB and club marks remain their owners' property; downloading these files does not itself grant reuse rights.

| Asset | Origin | License / credits | Treatment |
|---|---|---|---|
| Retired: `public/illustrations/mesa-field-guide.webp` | OpenAI image generation, created for this guide | AI-generated illustration; not a documentary photograph | Converted to WebP, 1942 × 809. Visible label: illustrated impression, not to scale. No team marks in artwork. |
| Retired: `public/illustrations/mesa-scenes.webp` | OpenAI image generation, created for this guide | AI-generated illustration | Four scenes: ballpark seats, park lake, hotel courtyard, patio dining. 1536 × 1024; CSS clips quadrants. Generic destination impressions, not depictions of specific amenities. |
| `public/photos/sloan-park-2023.webp` | [Sloan Park during Spring Training (2023)](https://commons.wikimedia.org/wiki/File:Sloan_Park_during_Spring_Training_(2023).jpg), Chew, March 23, 2023 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Creator, source and license linked in every figure caption. | Resized and converted to WebP; display crops vary. Credit includes “resized / cropped.” |
| `public/photos/riverview-lake-2024.webp` | [PXL_20240126_224851829](https://www.flickr.com/photos/13769222@N02/53489870776), Max, January 26, 2024 | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), verified on original Flickr page. Creator, original source and license linked in every figure caption. | Cropped WebP retrieved from the [attributed Riverview Lake article](https://outdoorsadventures4u.com/2026/11/11/riverview-lake-fishing-mesa-parking-shore-access/), whose download was available when Flickr image requests were rate-limited. Original licensing verified separately. |
| `src/components/brand/Wordmark.tsx`, `src/app/icon.svg`, `src/app/apple-icon.png` | Original sun line drawing and typographic lockup | Original site branding; Fraunces/DM Sans fonts under OFL | No club logos or mascots. Apple icon rendered by `scripts/build-art.mjs`. |
| `public/og/wrigleyville-west.png` | Rendered from the guide artwork and branding by `scripts/build-art.mjs` | Same provenance as components above | Social card, 1200 × 630. |
| `public/fonts/dm-sans.woff2` | DM Sans, copied from the local Osaka reference project | SIL Open Font License 1.1; full notice in `public/fonts/dmsans-OFL.txt` | Locally hosted via `next/font/local`. |
| Fraunces | Google Fonts via `next/font/google` | SIL Open Font License 1.1 | Self-hosted build output. |
| `public/maps/wrigleyville-west-base.svg`, `public/maps/sloan-park-plan.svg` | `scripts/build-map.mjs` from OpenStreetMap data, fetched November 30, 2026 | [© OpenStreetMap contributors, ODbL](https://www.openstreetmap.org/copyright) | Produced Works. Attribution beside maps and on the legal page. Raw data extracts are gitignored. |
| Category icons | Original code-drawn SVG | Original | Original interface artwork. |
| `src/data/routes.json` | OSM walking graph; OSRM one-time driving calculations | OSM attribution; [OSRM](https://project-osrm.org/) | Estimates, not live traffic or timed walks. |
| `src/data/schedule-2027.json` | Existing MLB Stats API pipeline | Factual dates, opponents and venues; source linked | Existing pipeline retained. No official graphics or logos copied. |

## Image-generation briefs

Tool: OpenAI `imagegen`, generation mode. No reference photographs were used to claim documentary accuracy. These are brief summaries of the generation direction, rather than a verbatim request log.

- **Mesa field-guide panorama:** richly painted editorial travel illustration of an Arizona spring-training destination; green ballpark, palms, lake, ochre architecture and desert mountains; warm gouache/screenprint texture; sophisticated forest-green, coral, golden and cream palette; wide composition; no text, team logos or mascots.
- **Four scene collection:** coordinated editorial paintings of a ballpark seating view, park lakeside walk, hotel courtyard and pool, and inviting patio dining; clear four-quadrant composition; same warm Arizona palette and painterly character; no logos or text.

Legacy code-drawn `HeroPanorama`, `Vignette`, `Badge` and older generated SVG artwork remain in the repository but no longer define the redesigned page layouts. The previous statement that this project used no AI generation or photographs is superseded by this manifest.

## Experience-planner corrections, November 30, 2026

The original generated landscape scenes exaggerate mountains and invent venue details. They are **retired from rendered pages and social artwork**; a caption alone is not sufficient to set accurate expectations. Real dated photographs establish the look of actual places.

- `public/illustrations/experience-objects.webp`: generated with the built-in OpenAI image-generation tool. Six still lifes: glove/baseball, ball/pen, blank cap/shirt, travel bag/key, tacos/lemonade, suitcase/map. No team insignia or claimed real facilities. Full prompt: `docs/art-prompts/experience-objects.txt`. Prior illustration used only for texture/color reference. Saved output: 1536×1024 WebP; CSS selects cells.
- `public/photos/sloan-park-grandstand-2017.webp`: [Sloan Park](https://commons.wikimedia.org/wiki/File:Sloan_Park_(35676163164).jpg), redlegsfan21 (Daniel Betts), February 28, 2017. [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), verified on Wikimedia Commons (Flickr license review). Resized from 3036×2278 to 1400px wide, converted to WebP; display crops vary. This image adaptation is offered under CC BY-SA 2.0. Visible Cubs lettering and insignia remain within the actual stadium view. It is documentary editorial content, not an extracted logo or site identity. A photo license does not itself license trademarks or imply endorsement.
- `public/downloads/wrigleyville-west-map.pdf`: two-page A3 landscape Produced Work derived from the same OpenStreetMap geography and place coordinates as the interactive map; includes © OpenStreetMap contributors / ODbL attribution and routing-estimate qualification. Reproduce with `npm run map:pdf -- http://localhost:3000`. No official team graphics.

An entrance/marquee photograph with a verified reusable license was not located in this pass. The guide links to ABC15’s actual ballpark photo tour instead of copying those copyrighted images. Future photographer permission or a commissioned photo can fill that specific visual gap.

- `public/illustrations/dog-travel-baseball.webp`: original built-in OpenAI image generation, then image-edit mode, of a dog, travel bag, leash and bowl on paper. The owner's requested edit adds a plain green baseball cap and one baseball beside the bowl. No team marks or actual place or facility is represented. Prompts: `docs/art-prompts/dog-travel.txt` and `docs/art-prompts/dog-travel-baseball.txt`. Final output resized to 1024px WebP; the unedited intermediate is not used on the site.


## Watercolor orientation map — December 2, 2026

`public/illustrations/sloan-neighborhood-watercolor.webp` is an AI-assisted watercolor treatment of the repository's OpenStreetMap-derived `wrigleyville-west-base.svg`, cropped to viewBox `180 310 840 310`. Generated with the built-in image-generation tool; converted to WebP with Sharp. Field groups, streets, ballpark, hotel area and lake retain their source positions. It is an illustrated orientation map, not a route or gate-access plan. Street names and numbered guide links are rendered as HTML, not baked into the painting. The page carries OpenStreetMap contributor attribution.

Prompt: Apply refined watercolor washes and fine pencil lines to the supplied top-down map. Preserve the exact framing, field positions, street positions, lake outline, and building footprints. North up; panoramic 2.71:1. Warm ivory paper, sage grass, green fields, clay infields, pale roads, muted turquoise lake. Remove existing text; do not add routes, infrastructure, buildings, scenery, or labels. Keep all geographic positions unchanged.

## Seating illustration — December 2, 2026

`public/illustrations/baseball-seating-watercolor.webp`: built-in OpenAI image generation, style-transfer/edit mode, using the site's original code-drawn seating schematic as the reference. Saved at 1200 × 800 WebP. The watercolor retains a simple diamond, lawn and two seating bands; it does not depict actual sections, facilities or measured shade. Text labels remain HTML and respond to the seat preference. Visible caption: “Schematic · not a section or shade map.” Full prompt: `docs/art-prompts/baseball-seating-watercolor.txt`.

## Sloan Park card watercolor — December 2, 2026

`public/illustrations/sloan-park-watercolor.webp`: built-in OpenAI image generation, style-transfer/edit mode, adapting [Sloan Park during Spring Training (2023), by Chew](https://commons.wikimedia.org/wiki/File:Sloan_Park_during_Spring_Training_(2023).jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The reference is `public/photos/sloan-park-2023.webp`. Repainted, simplified, reframed as a square vignette, then converted with Sharp to 900 × 900 WebP. Shows the ballpark and Sloan Park scoreboard sign; it is an illustration, not a current documentary view. An adjacent “Art credit” links to full source, creator, license and changes at `/sources#sloan-park-watercolor`. Full prompt: `docs/art-prompts/sloan-park-watercolor.txt`.

## Shallow-relief orientation map — December 2, 2026

`public/illustrations/sloan-neighborhood-relief.webp` is the active map artwork. Built-in OpenAI image-generation edit of `sloan-neighborhood-watercolor.webp`, with a label-free raster of the same OpenStreetMap-derived SVG crop (`viewBox="180 310 840 310"`) as a second geometry reference. The edit adds restrained building side faces, short shadows and illustrated grandstand terraces, while keeping the north-up ground plane, road network, field locations, building footprints and lake outline aligned with the existing map. Heights, roof treatments and seating relief are illustrative, not surveyed architecture or a section plan. No new geographic facilities were requested. HTML street names and map hotspots remain unchanged.

The generated PNG was 2063 × 762; Sharp added one pixel of paper-colored horizontal padding, without stretching, and converted it to 2064 × 762 WebP at quality 90. The previous flat watercolor is retained as the source asset. Visual comparison checked the freeway, roundabouts, Clark Street, Rio Salado Parkway, stadium diamond, practice fields, hotel area and lake against the source. Map attribution remains © OpenStreetMap contributors / ODbL. Full verbatim prompt: `docs/art-prompts/sloan-neighborhood-relief.txt`.

## Transparent experience illustrations — December 2, 2026

`public/illustrations/experience-objects-transparent.webp`: built-in OpenAI imagegen background-extraction edit of the original generated `experience-objects.webp`. Preserves the six objects and their 3 × 2 sprite positions on a 1536 × 1024 canvas, with real alpha outside the illustrations. Converted to WebP with Sharp at quality 90 and alpha quality 100; no background flattening. Used by `ExperienceArt` so the artwork sits directly on the page without rectangular paper patches. Full prompt: `docs/art-prompts/experience-objects-transparent.txt`.

## Pictorial landmark map — December 2, 2026

`public/illustrations/sloan-neighborhood-landmarks.webp` supersedes the shallow-relief version as the active map. Generated with the built-in OpenAI image-generation tool in edit mode from `sloan-neighborhood-relief.webp` plus the licensed 2023 Sloan Park photograph by Chew ([source](https://commons.wikimedia.org/wiki/File:Sloan_Park_during_Spring_Training_(2023).jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The photograph informs the stadium's canopy, seating, concourse and scoreboard; the map changes viewpoint and simplifies those features into an architectural illustration. The north-up ground plan remains derived from OpenStreetMap. Existing roads, roundabouts, lake shoreline, field positions and building-footprint anchors are retained.

Hotel facade colors, stories, window patterns and material accents were researched from the official [Courtyard Mesa gallery](https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/photos/) and [Sheraton Mesa gallery](https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/photos/). Their photographs were used for factual architectural research only, not supplied to the final generation or included in the site. Building heights, facades, canopy details and landscaping are pictorial interpretations, not surveyed architectural plans or exact tree positions. Existing HTML street names and hotspot coordinates are unchanged. The 2017 CC BY-SA stadium photo is not an input to the final asset.

Final PNG output was 2064 × 762 and converted without resizing to WebP with Sharp, quality 90. Full accepted prompt: `docs/art-prompts/sloan-neighborhood-landmarks.txt`. The previous watercolor and shallow-relief assets remain as historical source versions. A preliminary candidate that used extra photographic inputs was discarded and was never installed in the site. Credit to Chew / CC BY 4.0 and © OpenStreetMap contributors / ODbL is retained in the guide's sources; map attribution is also visible on the artwork frame.

## Sloan Park visitor map — December 2, 2026

`public/illustrations/sloan-park-orientation-watercolor.webp` is a built-in OpenAI image-generation edit of a raster of the repository’s OSM-derived `sloan-park-plan.svg` (1600 × 1135). The existing homepage map provides the watercolor style reference; the licensed 2023 Sloan Park photograph by Chew (source and CC BY 4.0 credit above) provides stadium architecture reference. The full verbatim prompt is in `docs/art-prompts/sloan-park-orientation-watercolor.txt`. The generated PNG was converted with Sharp to 1489 × 1056 WebP at quality 90.

The ground plan retains the north-up park footprint and surrounding roads. Grandstands, roofs and vegetation are pictorial interpretations. Gate and facility markers show broad areas from the Cubs’ A–Z and transportation guides; seating markers do not identify exact sections or guarantee shade. CSS crops the same image for park-focused views and shows the full frame for practice and hotel dining. All text, street labels and interactive pins are HTML. Every map includes OSM attribution, a visible approximation note, and a link to the photograph’s creator/license and adaptation credit. No official seating chart or parking artwork is copied.

The owner also supplied the Sloan Park complex diagram showing Fields 1–6, Red/Blue/Brown lots and staff-only areas. Its factual field ordering and broad lot relationships inform the HTML labels on the existing neighborhood and ballpark maps; the supplied artwork and club marks are not republished. Lot labels do not imply unrestricted access or a current parking price. The official transportation page and parking map remain linked for current access.
