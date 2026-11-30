import rawPlaces from "@/data/places.json";
import frame from "@/data/map-frame.json";
import routes from "@/data/routes.json";

export type Category = "ballpark" | "practice" | "hotel" | "park" | "shopping" | "landmark";

export type Place = {
  id: string;
  name: string;
  category: Category;
  lat: number;
  lng: number;
  address: string;
  summary: string;
  details: string[];
  link: { href: string; label: string } | null;
  sources: string[];
  public: boolean;
};

export type MapPlace = Place & {
  x: number; // percent of map width
  y: number; // percent of map height
  walk: { miles: number; minutes: number } | null;
};

export const categories: Record<Category, { label: string; plural: string; color: string }> = {
  ballpark: { label: "Ballpark", plural: "Ballpark", color: "#8e2f24" },
  practice: { label: "Practice fields", plural: "Practice fields", color: "#3d5a40" },
  hotel: { label: "Hotel", plural: "Hotels", color: "#1c3550" },
  park: { label: "Park", plural: "Parks", color: "#2f6880" },
  shopping: { label: "Shops & food", plural: "Shops & food", color: "#a9452a" },
  landmark: { label: "Landmark", plural: "Landmarks", color: "#4a4740" },
};

export const places = rawPlaces as Place[];

const { bbox } = frame;

export function project(lat: number, lng: number) {
  const x = ((lng - bbox.west) / (bbox.east - bbox.west)) * 100;
  const y = ((bbox.north - lat) / (bbox.north - bbox.south)) * 100;
  return { x, y };
}

const walking = routes.walking as Record<string, { miles: number; minutes: number }>;

export const mapPlaces: MapPlace[] = places.map((p) => ({
  ...p,
  ...project(p.lat, p.lng),
  walk: walking[p.id] ? { miles: walking[p.id].miles, minutes: walking[p.id].minutes } : null,
}));

export const placeById = Object.fromEntries(mapPlaces.map((p) => [p.id, p])) as Record<string, MapPlace>;

export const walkingMethod = routes.walkingMethod;
export const drivingMethod = routes.drivingMethod;
export const driving = routes.driving as Record<string, { name: string; miles: number; minutes: number }>;
export const cactusParks = routes.cactusParks;

/** Artistic area labels drawn over the map (positions from OpenStreetMap features). */
export const areaLabels = [
  { text: "Salt River", lat: 33.4384, lng: -111.8835, size: "lg" as const },
  { text: "Riverview Park", lat: 33.4326, lng: -111.8742, size: "md" as const },
  { text: "Cubs practice complex", lat: 33.4302, lng: -111.8872, size: "md" as const },
  { text: "Mesa Riverview", lat: 33.4318, lng: -111.8662, size: "md" as const },
].map((l) => ({ ...l, ...project(l.lat, l.lng) }));
