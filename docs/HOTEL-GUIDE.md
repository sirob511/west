# Hotels within about a 30-minute walk of Sloan Park

Research and route snapshot: December 2, 2026.

The hotel guide keeps Courtyard Mesa and Sheraton Mesa as the simplest choices beside the ballpark, then adds five hotel brands farther east or west. Seven hotels occupy six map locations: Fairfield Inn & Suites Tempe and TownePlace Suites Tempe share an address and common spaces, so they use one numbered marker and one paired map callout. Each hotel retains its own official booking link.

## Primary hotel sources

Official hotel pages supply names, addresses and amenities. They do not supply our walking times. Source IDs are registered in `src/data/sources.ts`.

| Source ID | Hotel and official source | Address | Useful verified facts |
| --- | --- | --- | --- |
| `courtyard` | [Courtyard Mesa at Wrigleyville West](https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/overview/) | 2224 W Rio Salado Pkwy, Mesa, AZ 85201 | Across from Sloan Park; outdoor pool and The Bistro; breakfast is not complimentary by default. |
| `sheraton` | [Sheraton Mesa Hotel at Wrigleyville West](https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/overview/) | 860 N Riverview, Mesa, AZ 85201 | Heated outdoor pools, Stats Sports Grill and Curve pool bar. |
| `homewood` | [Homewood Suites by Hilton Phoenix Tempe ASU Area](https://www.hilton.com/en/hotels/phxtuhw-homewood-suites-phoenix-tempe-asu-area/) | 66 S Rockford Dr, Tempe, AZ 85281 | In-suite kitchens, included hot breakfast and outdoor pool. |
| `hilton-garden` | [Hilton Garden Inn Phoenix/Tempe ASU Area](https://www.hilton.com/en/hotels/phxaagi-hilton-garden-inn-phoenix-tempe-asu-area/) | 86 S Rockford Dr, Tempe, AZ 85281 | Great American Grill restaurant and outdoor pool. |
| `fairfield` | [Fairfield Inn & Suites Tempe](https://www.marriott.com/en-us/hotels/phxfe-fairfield-inn-and-suites-tempe/overview/) | 1929 E Rio Salado Pkwy, Tempe, AZ 85288 | Included hot breakfast, outdoor pool and The Way Station restaurant; shared common spaces with TownePlace. |
| `towneplace` | [TownePlace Suites Tempe](https://www.marriott.com/en-us/hotels/phxpe-towneplace-suites-tempe/overview/) | 1929 E Rio Salado Pkwy, Tempe, AZ 85288 | Full kitchens, included hot breakfast and outdoor pool; same location as Fairfield. |
| `hyatt` | [Hyatt Place Phoenix/Mesa](https://www.hyatt.com/hyatt-place/en-US/phxzm-hyatt-place-phoenix-mesa) | 1422 W Bass Pro Dr, Mesa, AZ 85201 | Included breakfast, outdoor pool, guest-room seating areas and The Placery lobby bar. |

Hyatt's [official FAQ](https://www.hyatt.com/hyatt-place/en-US/phxzm-hyatt-place-phoenix-mesa/faqs) also describes Sloan Park as within walking distance (`hyatt-place-faq`). This supports the general claim, not a specific duration. Existing pet-policy records are unchanged by this update. No room rates, availability or affiliate relationships are inferred.

## Walking estimates

`src/data/hotel-walking.json` records the complete reproducible route snapshot: origin coordinates and sources, destination, routing request URLs, native pedestrian distance and duration, snapped endpoints and connection offsets.

- Router: [Valhalla's FOSSGIS service](https://valhalla1.openstreetmap.de/), using the pedestrian profile and OpenStreetMap walking network.
- Common destination: the south entrance of Sloan Park near First Base Gate, latitude `33.4302`, longitude `-111.8815`.
- Walking speed: 3 mph (`4.828032` km/h).
- Distance: routed pedestrian distance plus the short straight-line offsets connecting hotel coordinates and the destination to the mapped network.
- Displayed time: distance divided by walking speed, rounded **up** to the next five minutes. Mileage is rounded to one decimal place.
- Exclusions: signal waits, stops, security queues and walking to a seat. Pace, heat and current access can increase the trip time. This is routing evidence, not an on-foot accessibility audit.

| Hotel | Route distance, including offsets | Displayed walk |
| --- | ---: | ---: |
| Courtyard | 258.1 m / 0.2 mi | About 5 min |
| Sheraton | 399.9 m / 0.2 mi | About 5 min |
| Hilton Garden Inn | 1,755.5 m / 1.1 mi | About 25 min |
| Homewood Suites | 1,965.7 m / 1.2 mi | About 25 min |
| Fairfield | 2,222.8 m / 1.4 mi | About 30 min |
| TownePlace | 2,227.9 m / 1.4 mi | About 30 min |
| Hyatt Place | 2,368.4 m / 1.5 mi | About 30 min |

Courtyard, Sheraton and Hyatt use the existing OpenStreetMap hotel locations from `places.json`. Homewood and Hilton Garden Inn use OpenStreetMap building coordinates matched to their official street addresses (ways `870952683` and `870952692`). Fairfield and TownePlace use coordinates exposed by their official Marriott map links.

The west-side walks follow Rio Salado Parkway through the Loop 101 interchange. Hyatt's east-side route uses Mesa Riverview, Riverview Park and Paseo Lago Vista. Off-map arrows preserve those directions without stretching or inventing geography in the established neighborhood watercolor. They indicate continuation beyond the illustrated crop, not a precise traced walking route. Numbered markers and hotel cards highlight each other while keeping all hotel answers visible.

On desktop, the map starts with no hotel selected and no route. A reserved details card beside the artwork starts with a "Choose a hotel" prompt, then shows the selected hotel with a sage surface, terracotta edge and a brief color emphasis. Its position and size stay constant across selections: all summaries share one intrinsic grid cell, with inactive summaries hidden and inert. It remains in normal page flow, without floating positioning or automatic scrolling. The short-screen version keeps the name, walk and actions while the full listings retain all facts. Painted SVG arrows communicate the off-map continuation visually. At 1100px and below, the map is static with numbered references to Courtyard and Sheraton. All seven hotel listings follow directly, with no arrows, route animation, selection card or hidden selection controls in the tab order.

`src/data/hotel-map-paths.ts` contains simplified native Valhalla pedestrian shapes projected onto the existing watercolor crop. A schematic connector joins the visual Sloan Park marker to the south-entrance routing point; short final connectors reach the two hotel building anchors. The west/east routes end at the artwork boundary rather than inventing hotel positions. These orientation lines do not replace the linked walking directions. On desktop, their 4.5px dashed stroke is revealed once over 800 ms and remains static; reduced motion skips the animation. `HotelMapRoute` projects the points into actual CSS-pixel coordinates and measures the path before drawing. Its reveal mask uses one dash longer than the entire route, avoiding the repeated gaps caused by normalized path lengths on a stretched, non-scaling SVG. Resizing reprojects the completed route without replaying it; switching hotels cancels the previous draw.

Run `npm run qa:hotels -- http://localhost:3100` against a production build; append `firefox` or `webkit` to use another installed Playwright browser. Besides the layout, links and keyboard checks, the script samples actual rendered pixels at several animation stages for every route. It verifies that the reveal advances from the start without separate downstream segments, the finished line has no oversized gaps, and resizing or reduced-motion changes leave a complete static route. Checking CSS animation values alone does not detect the original rendering bug.

## Scope and exclusions

These seven properties meet the guide's approximate 30-minute walking scope under the stated method. Fairfield and TownePlace are included as a shared location, not duplicated map destinations. Downtown Mesa and other more distant hotels are outside this compact walking guide.

Third-party nearby-hotel aggregators were not used for walk times: several locate Sloan Park near Dobson Road and incorrectly place Hyatt closer than Courtyard or Sheraton. Hilton's destination-distance summaries also conflict between adjacent properties and are not interpreted as walking routes. The pedestrian route snapshot is the consistent basis for every displayed time.

Map and walking-network data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under ODbL 1.0. The existing watercolor's separate geometry and illustration provenance remains in the neighborhood-map documentation.
