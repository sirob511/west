"use client";

import { useState, type ReactNode } from "react";

const OPTIONS = [
  { value: "all", label: "All games" },
  { value: "home", label: "At Sloan Park" },
  { value: "away", label: "Road games" },
] as const;

type Value = (typeof OPTIONS)[number]["value"];

/** Toggles visibility of server-rendered schedule rows via a data attribute (rows stay in the HTML). */
export function ScheduleFilter({ children, counts }: { children: ReactNode; counts: Record<Value, number> }) {
  const [filter, setFilter] = useState<Value>("all");
  return (
    <div data-filter={filter} className="schedule-filter">
      <div role="group" aria-label="Filter games" className="mb-5 flex flex-wrap gap-2">
        {OPTIONS.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={filter === o.value}
            onClick={() => setFilter(o.value)}
            className={`label min-h-10 rounded-full border-2 border-ink px-4 py-1.5 text-[0.8rem] transition-colors ${
              filter === o.value ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-cream"
            }`}
          >
            {o.label} <span className="opacity-70">({counts[o.value]})</span>
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}
