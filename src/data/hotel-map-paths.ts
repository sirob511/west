/**
 * Schematic orientation lines for the existing neighborhood watercolor.
 * Coordinates are percentages of the artwork, not geographic coordinates.
 *
 * The on-map segments are simplified from the 2026-12-02 Valhalla pedestrian
 * shapes behind hotel-walking.json. They use the same map-frame.json projection
 * and (180, 310, 840, 310) crop documented in guide-map.ts. The walking-network
 * destination (33.430191, -111.881498), beside the requested south entrance,
 * projects to (47.85, 74.37).
 *
 * Each line starts at the visual Sloan Park marker (47, 60), then joins that
 * south-entrance point. This stadium connector, simplification, and final joins
 * to hotel building anchors are illustrative, not turn-by-turn directions.
 * Outlying hotels have no invented position inside the artwork: their lines
 * stop at the appropriate edge, continuing toward the labeled spillover arrow.
 */
export type HotelMapPoint = readonly [number, number];

const westViaRioSalado: readonly HotelMapPoint[] =
  [[47, 60], [47.85, 74.37], [46.14, 75.38], [40.69, 72.16], [40.70, 87.05], [0, 88.89]];

const westToTempeMarketplace: readonly HotelMapPoint[] =
  [[47, 60], [47.85, 74.37], [46.14, 75.38], [40.69, 72.16], [40.70, 87.05], [39.18, 87.09], [39.16, 89.78], [19.01, 90.25], [17.50, 91.10], [0, 92.36]];

export const hotelMapRoutes: Readonly<Record<string, readonly HotelMapPoint[]>> = {
  // Hotel walkway and Paseo Lago Vista, ending at the Courtyard building anchor.
  courtyard:
    [[47, 60], [47.85, 74.37], [49.06, 73.41], [53.92, 65.58], [54.96, 65.04], [54.96, 62.87], [58.32, 62.77], [57.83, 61.33], [59.63, 61.28], [59.61, 57.717]],

  // Sheffield Avenue and the west hotel drive, ending at the Sheraton anchor.
  sheraton:
    [[47, 60], [47.85, 74.37], [49.06, 73.41], [53.92, 65.58], [54.96, 65.04], [54.99, 52.17], [58.91, 52.12], [59.91, 45.75], [64.921, 51.91]],

  // These two westbound routes share the entire portion visible in this crop.
  "hilton-garden": westViaRioSalado,
  homewood: westViaRioSalado,

  // Fairfield and TownePlace share one building and the same visible route.
  fairfield: westToTempeMarketplace,
  towneplace: westToTempeMarketplace,

  // Paseo Lago Vista, Riverview Park's north side and the Dobson Road crossing.
  "hyatt-place":
    [[47, 60], [47.85, 74.37], [49.06, 73.41], [53.92, 65.58], [54.96, 65.04], [70.32, 64.70], [70.38, 38.39], [71.28, 38.63], [73.64, 35.37], [77.11, 35.28], [81, 33.76], [87.89, 26.15], [89.73, 26.77], [90.96, 28.40], [92.69, 33.29], [96.19, 25.29], [100, 20.43]],
};
