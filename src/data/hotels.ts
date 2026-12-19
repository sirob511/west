import { bookingLinks, type BookingKey } from "@/data/booking";
import walking from "@/data/hotel-walking.json";

type HotelId = keyof typeof walking.routes;

const hotelDetails: {
  id: HotelId;
  bookingId: BookingKey;
  locationId: string;
  name: string;
  address: string;
  summary: string;
  walkNote: string;
}[] = [
  {
    id: "courtyard", bookingId: "courtyard", locationId: "courtyard",
    name: "Courtyard Mesa at Wrigleyville West",
    address: "2224 W. Rio Salado Pkwy., Mesa, AZ 85201",
    summary: "Outdoor pool. Breakfast and coffee at the Bistro.",
    walkNote: "Just east of the ballpark, across Sheffield Avenue.",
  },
  {
    id: "sheraton", bookingId: "sheraton", locationId: "sheraton",
    name: "Sheraton Mesa Hotel at Wrigleyville West",
    address: "860 N. Riverview, Mesa, AZ 85201",
    summary: "Pools and on-site dining, beside Riverview Park.",
    walkNote: "Walk west past the Courtyard toward the ballpark.",
  },
  {
    id: "hilton-garden", bookingId: "hilton-garden", locationId: "hilton-garden",
    name: "Hilton Garden Inn Phoenix/Tempe ASU Area",
    address: "86 S. Rockford Dr., Tempe, AZ 85281",
    summary: "An outdoor pool and the Great American Grill on site.",
    walkNote: "West of Sloan Park. Follow Rio Salado Parkway east, past the Loop 101 interchange.",
  },
  {
    id: "homewood", bookingId: "homewood", locationId: "homewood",
    name: "Homewood Suites by Hilton Phoenix Tempe ASU Area",
    address: "66 S. Rockford Dr., Tempe, AZ 85281",
    summary: "Suites with kitchens, included hot breakfast and an outdoor pool.",
    walkNote: "Beside Hilton Garden Inn. Take the Rio Salado Parkway walking route east to Sloan Park.",
  },
  {
    id: "fairfield", bookingId: "fairfield", locationId: "fairfield",
    name: "Fairfield Inn & Suites Tempe",
    address: "1929 E. Rio Salado Pkwy., Tempe, AZ 85288",
    summary: "Included hot breakfast and an outdoor pool, by Tempe Marketplace.",
    walkNote: "Shares a building with TownePlace Suites. Walk east along Rio Salado Parkway.",
  },
  {
    id: "towneplace", bookingId: "towneplace", locationId: "towneplace",
    name: "TownePlace Suites Tempe",
    address: "1929 E. Rio Salado Pkwy., Tempe, AZ 85288",
    summary: "Full kitchens and included hot breakfast, with shared pool and common spaces.",
    walkNote: "Same address as Fairfield, with the same walk east along Rio Salado Parkway.",
  },
  {
    id: "hyatt-place", bookingId: "hyatt", locationId: "hyatt-place",
    name: "Hyatt Place Phoenix/Mesa",
    address: "1422 W. Bass Pro Dr., Mesa, AZ 85201",
    summary: "Included breakfast and an outdoor pool, near Mesa Riverview’s shops and restaurants.",
    walkNote: "East of Sloan Park. Walk through Mesa Riverview toward Dobson Road and the park.",
  },
];

export const hotels = hotelDetails.map((hotel, index) => ({
  ...hotel,
  number: index + 1,
  href: bookingLinks[hotel.bookingId].href,
  walk: walking.routes[hotel.id],
}));
export type WalkableHotel = (typeof hotels)[number];

export type HotelMapLocation = {
  id: string;
  number: number;
  label: string;
  minutes: number;
  edge?: "west" | "east";
  anchor?: { x: number; y: number };
  marker?: { x: number; y: number };
};

// These two anchors use the same OSM projection as guide-map.ts. Numbered
// callouts are offset vertically with leader lines so both remain legible on
// the static mobile map. Desktop edge arrows indicate direction, not a false location.
export const hotelLocations: HotelMapLocation[] = [
  { id: "courtyard", number: 1, label: "Courtyard Mesa", minutes: walking.routes.courtyard.minutes, anchor: { x: 59.61, y: 57.717 }, marker: { x: 59.61, y: 80 } },
  { id: "sheraton", number: 2, label: "Sheraton Mesa", minutes: walking.routes.sheraton.minutes, anchor: { x: 64.921, y: 51.91 }, marker: { x: 64.921, y: 22 } },
  { id: "hilton-garden", number: 3, label: "Hilton Garden Inn", minutes: walking.routes["hilton-garden"].minutes, edge: "west" },
  { id: "homewood", number: 4, label: "Homewood Suites", minutes: walking.routes.homewood.minutes, edge: "west" },
  { id: "fairfield", number: 5, label: "Fairfield Inn", minutes: walking.routes.fairfield.minutes, edge: "west" },
  { id: "towneplace", number: 6, label: "TownePlace Suites", minutes: walking.routes.towneplace.minutes, edge: "west" },
  { id: "hyatt-place", number: 7, label: "Hyatt Place", minutes: walking.routes["hyatt-place"].minutes, edge: "east" },
];

export const hotelWalkingMethod = walking.method;
export const hotelWalkDestination = walking.destination;
export const hotelRoutesChecked = walking.checked;

export function hotelWalkingDirections(hotel: WalkableHotel) {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${hotel.name}, ${hotel.address}`)}&destination=${hotelWalkDestination.lat},${hotelWalkDestination.lng}&travelmode=walking`;
}
