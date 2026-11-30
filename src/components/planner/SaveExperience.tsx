"use client";
import { type ExperienceId, experiences } from "@/data/experiences";
import { updateTrip, useTrip } from "./trip-store";
export function SaveExperience({ id }: { id: ExperienceId }) {
  const trip = useTrip();
  const saved = trip.experiences.includes(id);
  const title = experiences.find((e) => e.id === id)!.short;
  return (
    <button
      className={`save-experience ${saved ? "is-saved" : ""}`}
      type="button"
      aria-pressed={saved}
      aria-label={`${saved ? "In my trip" : "Add to my trip"}: ${title}`}
      onClick={() =>
        updateTrip((t) => ({
          ...t,
          ...(id === "transport" && !t.experiences.includes(id)
            ? { transport: "walk" as const }
            : {}),
          experiences: t.experiences.includes(id)
            ? t.experiences.filter((e) => e !== id)
            : [...t.experiences, id],
        }))
      }
    >
      <span aria-hidden="true">{saved ? "✓" : "+"}</span>{" "}
      {saved ? "In my trip" : "Add to my trip"}
    </button>
  );
}
