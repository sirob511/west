import { experiences, type ExperienceId } from "@/data/experiences";
export type Trip = {
  version: 1;
  arrival: string;
  days: number;
  party: "family" | "friends" | "baseball";
  transport: "walk" | "car";
  experiences: ExperienceId[];
};
export const defaultTrip: Trip = {
  version: 1,
  arrival: "2027-02-20",
  days: 3,
  party: "family",
  transport: "walk",
  experiences: ["game", "stay", "family"],
};
export function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^2027-\d{2}-\d{2}$/.test(value))
    return false;
  const d = new Date(value + "T12:00:00Z");
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}
export function normalizeTrip(raw: unknown): Trip {
  const v = raw && typeof raw === "object" ? (raw as Partial<Trip>) : {};
  return {
    version: 1,
    arrival: validDate(v.arrival) ? v.arrival : defaultTrip.arrival,
    days:
      Number.isInteger(v.days) && Number(v.days) >= 2 && Number(v.days) <= 5
        ? Number(v.days)
        : 3,
    party: ["family", "friends", "baseball"].includes(v.party ?? "")
      ? v.party!
      : "family",
    transport: v.transport === "car" ? "car" : "walk",
    experiences: Array.isArray(v.experiences)
      ? [
          ...new Set(
            v.experiences.filter((id) => experiences.some((e) => e.id === id)),
          ),
        ]
      : [...defaultTrip.experiences],
  };
}
export function dateAfter(iso: string, days: number) {
  const d = new Date(iso + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
export function tripQuery(trip: Trip) {
  return new URLSearchParams({
    trip: "1",
    arrival: trip.arrival,
    days: String(trip.days),
    party: trip.party,
    transport: trip.transport,
    experiences: trip.experiences.join(","),
  }).toString();
}
export function readSharedTrip(search: string): Trip | null {
  const q = new URLSearchParams(search);
  if (q.get("trip") !== "1") return null;
  return normalizeTrip({
    arrival: q.get("arrival"),
    days: Number(q.get("days")),
    party: q.get("party"),
    transport: q.get("transport"),
    experiences: (q.get("experiences") ?? "").split(",").filter(Boolean),
  });
}
