import raw from "./schedule-2027.json";
import routes from "./routes.json";

export type Game = (typeof raw.games)[number] & { splitSquad: boolean };

export const season = raw.season;
export const scheduleRetrieved = raw.retrieved;
export const games = raw.games as Game[];
export const homeGames = games.filter((g) => g.home);
export const awayGames = games.filter((g) => !g.home);

// Dates confirmed in league and club announcements (see /sources).
export const keyDates = [
  { date: "2027-02-19", label: "Spring opener", detail: "Cubs at Athletics, Hohokam Stadium, Mesa", sources: ["mlb-2027-spring-release", "statsapi-2027"] },
  { date: "2027-02-20", label: "Home opener at Sloan Park", detail: "Cincinnati Reds", sources: ["statsapi-2027"] },
  { date: "2027-03-23", label: "Final spring game", detail: "Milwaukee Brewers at Sloan Park", sources: ["statsapi-2027", "brewers-2027-release"] },
  { date: "2027-03-25", label: "Opening Day in Chicago", detail: "Cubs vs. Cleveland Guardians at Wrigley Field", sources: ["suntimes-2027-regular"] },
] as const;

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return { year: y, month: MONTHS[m - 1], monthShort: MONTHS_SHORT[m - 1], day: d, weekday: WEEKDAYS[dow], weekend: dow === 0 || dow === 6 };
}
export const longDate = (iso: string) => {
  const p = parts(iso);
  return `${p.weekday}., ${p.month} ${p.day}`;
};

const venueToDrive: Record<string, string> = {};
for (const p of routes.cactusParks) venueToDrive[p.name] = p.id;
export function driveTo(venue: string) {
  const id = venueToDrive[venue];
  return id ? (routes.driving as Record<string, { miles: number; minutes: number }>)[id] : undefined;
}

export const weekendHomeGames = homeGames.filter((g) => parts(g.date).weekend);
export const nightHomeGames = homeGames.filter((g) => g.night);
