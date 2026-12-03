/**
 * Schematic orientation lines for the existing neighborhood watercolor.
 * Coordinates use the artwork's 0–100 viewBox, not geographic coordinates.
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
const westViaRioSalado =
  "M 47 60 L 47.85 74.37 L 46.14 75.38 L 40.69 72.16 L 40.70 87.05 L 0 88.89";

export const hotelMapPaths: Readonly<Record<string, string>> = {
  // Hotel walkway and Paseo Lago Vista, ending at the Courtyard building anchor.
  courtyard:
    "M 47 60 L 47.85 74.37 L 49.06 73.41 L 53.92 65.58 L 54.96 65.04 L 54.96 62.87 L 58.32 62.77 L 57.83 61.33 L 59.63 61.28 L 59.61 57.717",

  // Sheffield Avenue and the west hotel drive, ending at the Sheraton anchor.
  sheraton:
    "M 47 60 L 47.85 74.37 L 49.06 73.41 L 53.92 65.58 L 54.96 65.04 L 54.99 52.17 L 58.91 52.12 L 59.91 45.75 L 64.921 51.91",

  // These two westbound routes share the entire portion visible in this crop.
  "hilton-garden": westViaRioSalado,
  homewood: westViaRioSalado,

  // Fairfield and TownePlace share one building and the same visible route.
  "marketplace-hotels":
    "M 47 60 L 47.85 74.37 L 46.14 75.38 L 40.69 72.16 L 40.70 87.05 L 39.18 87.09 L 39.16 89.78 L 19.01 90.25 L 17.50 91.10 L 0 92.36",

  // Paseo Lago Vista, Riverview Park's north side and the Dobson Road crossing.
  "hyatt-place":
    "M 47 60 L 47.85 74.37 L 49.06 73.41 L 53.92 65.58 L 54.96 65.04 L 70.32 64.70 L 70.38 38.39 L 71.28 38.63 L 73.64 35.37 L 77.11 35.28 L 81 33.76 L 87.89 26.15 L 89.73 26.77 L 90.96 28.40 L 92.69 33.29 L 96.19 25.29 L 100 20.43",
};
