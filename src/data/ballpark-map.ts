import type { OrientationLandmark } from "./guide-map";

export type ParkMapView = "seating" | "rules" | "layout" | "beyond-game";

// Percentages of the full ballpark-frame.json map, before the CSS crop.
// Gates follow the sides identified in the club's guide. Seating/facility
// markers identify broad areas, not surveyed entrances, sections or shade.
export const parkMapPlaces: Record<ParkMapView, readonly OrientationLandmark[]> = {
  seating: [
    { number: 1, label: "Infield Reserved", x: 36, y: 60, shade: { tone: "shade", label: "Most shade" },
      description: "Start with the upper rows for an afternoon game." },
    { number: 2, label: "Infield Box", x: 46, y: 66, shade: { tone: "mixed", label: "Shade varies" },
      description: "Near the dugouts. Some seats gain shade later." },
    { number: 3, label: "Outfield lawn", x: 58, y: 44, shade: { tone: "sun", label: "Full sun" },
      description: "General admission. Bring a blanket and arrive early for a spot. Chairs aren’t allowed." },
    { number: 4, label: "Budweiser Rooftop", x: 48, y: 32, shade: { tone: "sun", label: "Mostly sunny" },
      description: "Separate ticket. Seating is first come, first served. The deck has some shade structures." },
  ],
  layout: [
    { number: 1, label: "Home Plate Gate", x: 34, y: 76.5,
      description: "Southwest entrance. First Aid is behind Section 111 nearby; the cash-to-card ATM is inside this gate." },
    { number: 2, label: "First Base Gate", x: 49.3, y: 79.5,
      description: "South entrance for the shopping-center shuttles. Fan Services and the replica marquee are just inside." },
    { number: 3, label: "Right Field Gate", x: 63.8, y: 65.5,
      description: "Southeast entrance, with the Cubs shop just inside. Rideshare pickup is across Sheffield Avenue; follow the posted signs." },
    { number: 4, label: "Center Field Gate", x: 48.7, y: 26.6,
      description: "North entrance by the outfield. Follow the lot signs and staff directions for accessible shuttle stops." },
  ],
  rules: [
    { number: 1, label: "First Aid", x: 36, y: 71,
      description: "Behind Section 111, near Home Plate Gate. Ask any staff member for help if you need care." },
    { number: 2, label: "Fan Services", x: 49, y: 74,
      description: "Inside First Base Gate: accessibility help, food guides, sensory bags and child ID wristbands." },
    { number: 3, label: "Kids Zone", x: 61, y: 38,
      description: "Northeast corner, with a miniature diamond and designated stroller parking. Children age 2 and under can sit on an adult’s lap without a ticket." },
  ],
  "beyond-game": [
    { number: 1, label: "Practice fields", x: 18, y: 48,
      description: "Start west of Clark Street before the game. Check that morning’s workout schedule and public access.", href: "/watch-practice", linkLabel: "Watch practice" },
    { number: 2, label: "Cubs shop", x: 61, y: 64,
      description: "Inside Right Field Gate. On game days, visit after entering with your ticket.", href: "/gear", linkLabel: "Cubs gear" },
    { number: 3, label: "Hotel dining", x: 81, y: 57,
      description: "Courtyard Bistro for breakfast; Sheraton’s Stats Sports Grill for dinner. Both hotels are beside the ballpark.", href: "/food-and-drink", linkLabel: "Eat & drink" },
  ],
};
