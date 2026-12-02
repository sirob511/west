export type OrientationLandmark = {
  number: number;
  label: string;
  description: string;
  highlights?: readonly string[];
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
    description: "The Cubs’ spring training home. Every spring home game is played here. Choose a seat near the field or watch from the outfield lawn.",
    href: "/sloan-park",
    linkLabel: "Game-day guide",
    ...positions.sloanPark,
  },
];

export const practiceLandmarks: readonly OrientationLandmark[] = [
  {
    number: 1,
    label: "Fields 3–6",
    description: "Watch Cubs workouts on the public fields at the west end of the complex. Use the marked viewing areas and follow staff directions.",
    href: "/watch-practice",
    linkLabel: "Practice times & access",
    ...positions.westFields,
  },
  {
    number: 2,
    label: "Main practice fields",
    description: "Across Clark Street from Sloan Park. Watch from the public viewing areas when the fields are open. The performance center building is private.",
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
    description: "Children 12 and under: ask staff for the autograph area beside Field 1 and the Red Lot before a home game. Bring an item and a pen.",
    href: "/autographs",
    linkLabel: "Autograph guide",
    ...positions.fieldOne,
  },
  {
    number: 2,
    label: "Home Plate Gate",
    description: "Wait in the public area by the player walkway outside the stadium’s southwest side. Players sometimes stop on their way from practice before home games, usually for children. Keep the walkway clear.",
    href: "/autographs",
    linkLabel: "Autograph timing & access",
    ...positions.homePlateGate,
  },
];

const gearLandmarks: readonly OrientationLandmark[] = [
  {
    number: 1,
    label: "Ballpark store",
    description: "The ballpark store is inside Right Field Gate, on Sloan Park’s southeast side. Look here for Cubs gear once you’re inside the park.",
    href: "/gear",
    linkLabel: "Ballpark shopping guide",
    ...positions.rightFieldArea,
  },
];

const stayLandmarks: readonly OrientationLandmark[] = [
  {
    number: 1,
    label: "Wrigleyville West hotels",
    highlights: ["Courtyard Mesa", "Sheraton Mesa"],
    description: "Both are just east of Sloan Park, about a 5-minute walk from the ballpark’s south side.",
    href: "/where-to-stay",
    linkLabel: "Compare the nearby hotels",
    ...positions.nearbyHotels,
  },
];

const foodLandmarks: readonly OrientationLandmark[] = [
  {
    number: 1,
    label: "Hotel restaurants",
    description: "Breakfast and coffee at the Courtyard Bistro; dinner from 5 p.m. at the Sheraton’s Stats Sports Grill. Both are just east of Sloan Park.",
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
  practice: "2027 workout times aren’t posted yet. The lockout may affect public access.",
  autographs: "Autograph areas follow 2026 visitor guidance. Check access with staff; signatures aren’t guaranteed.",
  gear: "Contact the store before a non-game-day visit. The marker shows the general store area.",
  food: "More restaurants: Mesa Riverview, east of Dobson Road beyond this map. About a 20-minute walk from Sloan Park, depending on the restaurant. Confirm restaurant hours for your visit.",
};

export const defaultLandmarks: readonly OrientationLandmark[] = [
  practiceLandmarks[0],
  { ...practiceLandmarks[1], href: "/autographs", linkLabel: "Autograph locations" },
  { ...gameLandmarks[0], number: 3 },
  { ...stayLandmarks[0], number: 4 },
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
