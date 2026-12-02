export type OrientationLandmark = {
  number: number;
  label: string;
  description: string;
  href?: string;
  linkLabel?: string;
  x: number;
  y: number;
};

export type GuideActivityId = "game" | "practice" | "autographs" | "gear" | "stay" | "food";

// Coordinates are percentages of sloan-neighborhood-watercolor.webp.
// The source is map-frame.json (1600×871), cropped to (180,310,840,310).
// Hotel locations are projected from places.json, not estimated from the painting:
// x = (((lng-west)/(east-west)*1600)-180)/840*100
// y = (((north-lat)/(north-south)*871)-310)/310*100
// Courtyard: 33.43108, -111.87946 → (59.610%, 57.717%).
// Sheraton: 33.43139, -111.87854 → (64.921%, 51.910%).
// One shared hotel-area marker keeps nearby places legible at phone sizes.
const positions = {
  westFields: { x: 15.5, y: 57 },
  mainFields: { x: 34.5, y: 44 },
  sloanPark: { x: 47, y: 55 },
  fieldOne: { x: 34, y: 55 },
  homePlateGate: { x: 43.5, y: 73 },
  nearbyHotels: { x: 63, y: 52 },
  // Southeast stadium area, based on the club's named gate side. This is an
  // approximate area marker, not a surveyed store entrance or gate position.
  rightFieldArea: { x: 53, y: 65 },
} as const;

const gameLandmarks: readonly OrientationLandmark[] = [
  {
    number: 1,
    label: "Sloan Park",
    description: "2330 W. Rio Salado Parkway. Gates open 90 minutes before first pitch under the 2026 rules. Mobile tickets; cashless payment.",
    href: "/sloan-park",
    linkLabel: "Game-day guide",
    ...positions.sloanPark,
  },
];

export const practiceLandmarks: readonly OrientationLandmark[] = [
  {
    number: 1,
    label: "Fields 3–6",
    description: "Public workout fields at the west end of the complex. 2027 workout times aren’t posted yet; check the daily schedule and follow posted access signs.",
    href: "/watch-practice",
    linkLabel: "Practice times & access",
    ...positions.westFields,
  },
  {
    number: 2,
    label: "Main practice fields",
    description: "Across Clark Street from Sloan Park. Watch from public viewing areas when access is open. The performance center building is private.",
    href: "/watch-practice",
    linkLabel: "Practice guide",
    ...positions.mainFields,
  },
  {
    number: 3,
    label: "Sloan Park",
    description: "The game-day ballpark is east of the practice fields, across Clark Street. Leave time to walk back and enter before first pitch.",
    href: "/sloan-park",
    linkLabel: "Game-day guide",
    ...positions.sloanPark,
  },
];

// Approximate areas checked against the map in the 2026 visitor report:
// Field 1 is the southern main practice field, with the Red Lot to its south.
export const autographLandmarks: readonly OrientationLandmark[] = [
  {
    number: 1,
    label: "Field 1 · Red Lot",
    description: "Try before home games. A children’s autograph area for ages 12 and under was reported here in 2026. Ask staff whether it’s operating; 2027 arrangements are not confirmed.",
    href: "/autographs",
    linkLabel: "Autograph guide",
    ...positions.fieldOne,
  },
  {
    number: 2,
    label: "Home Plate Gate",
    description: "The player walkway outside the stadium’s southwest side. Before home games, players sometimes stop on their way from practice, generally for children. Signatures aren’t guaranteed.",
    href: "/autographs",
    linkLabel: "Autograph timing & access",
    ...positions.homePlateGate,
  },
];

const gearLandmarks: readonly OrientationLandmark[] = [
  {
    number: 1,
    label: "Ballpark store",
    description: "Inside Right Field Gate, on Sloan Park’s southeast side. The marker shows the general area. Check 2027 hours and non-game-day access before a separate shopping trip.",
    href: "/gear",
    linkLabel: "Ballpark shopping guide",
    ...positions.rightFieldArea,
  },
];

const stayLandmarks: readonly OrientationLandmark[] = [
  {
    number: 1,
    label: "Nearby hotels",
    description: "Courtyard Mesa and Sheraton Mesa are just east of Sloan Park. Both are about a 5-minute walk from the ballpark’s south side, depending on your gate and route.",
    href: "/where-to-stay",
    linkLabel: "Compare the nearby hotels",
    ...positions.nearbyHotels,
  },
];

const foodLandmarks: readonly OrientationLandmark[] = [
  {
    number: 1,
    label: "Hotel restaurants",
    description: "The Courtyard Bistro serves breakfast and coffee. Stats Sports Grill at the Sheraton serves dinner from 5 p.m. Both are just east of Sloan Park; confirm hours for your visit.",
    href: "/food-and-drink",
    linkLabel: "Menus, hours & nearby food",
    ...positions.nearbyHotels,
  },
];

export const activityLandmarks: Record<GuideActivityId, readonly OrientationLandmark[]> = {
  game: gameLandmarks,
  practice: practiceLandmarks.slice(0, 2),
  autographs: autographLandmarks,
  gear: gearLandmarks,
  stay: stayLandmarks,
  food: foodLandmarks,
};

// Mesa Riverview projects to x=115.887%, outside the watercolor crop. Keep its
// useful dining information in text rather than inventing a location on the map.
export const activityMapNotes: Partial<Record<GuideActivityId, string>> = {
  food: "More restaurants: Mesa Riverview, east of Dobson Road beyond this map. About a 20-minute walk from Sloan Park, depending on the restaurant.",
};

export const defaultLandmarks: readonly OrientationLandmark[] = [
  practiceLandmarks[0],
  { ...practiceLandmarks[1], href: "/autographs", linkLabel: "Autograph locations" },
  { ...gameLandmarks[0], number: 3 },
  {
    number: 4,
    label: "Nearby hotels",
    description: "Courtyard Mesa and Sheraton Mesa are next to the ballpark, with a short walk to games and practice.",
    href: "/where-to-stay",
    linkLabel: "Compare the two hotels",
    ...positions.nearbyHotels,
  },
  {
    number: 5,
    label: "Riverview Park",
    description: "Lake paths, a shaded playground and a seasonal splash pad beside the ballpark. Check splash-pad hours and closures before visiting.",
    href: "/beyond-baseball",
    linkLabel: "Park details",
    x: 80,
    y: 55,
  },
];
