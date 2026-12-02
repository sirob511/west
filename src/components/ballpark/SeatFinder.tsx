"use client";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { useState } from "react";
import Image from "next/image";
import { seatingAreas } from "@/data/sloan-park";
const choices = [
  {
    label: "More shade",
    index: 0,
  },
  {
    label: "Close to the action",
    index: 1,
  },
  {
    label: "Lawn",
    index: 3,
  },
];
export function SeatFinder() {
  const [selected, setSelected] = useState(0);
  const choice = choices[selected],
    area = seatingAreas[choice.index];
  return (
    <div className="seat-finder">
      <div
        className="seat-tabs"
        role="group"
        aria-label="Choose a seating preference"
      >
        {choices.map((c, i) => (
          <button
            type="button"
            key={c.label}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="seat-content">
        <div className="seat-illustration">
          <div className="seat-diagram">
            <Image
              src="/illustrations/baseball-seating-watercolor.webp"
              alt="Schematic baseball diamond: the lawn is beyond the outfield; Infield Box is near the field and Infield Reserved sits behind it."
              width={1200}
              height={800}
              sizes="(max-width: 700px) 100vw, 600px"
              loading="eager"
            />
            {[
              { text: "Infield Reserved", x: 31, y: 67 },
              { text: "Infield Box", x: 71, y: 49 },
              { text: "Lawn", x: 50, y: 19 },
            ].map((label, index) => (
              <span
                key={label.text}
                className={`seat-diagram-label ${selected === index ? "is-selected" : ""}`}
                style={{ left: `${label.x}%`, top: `${label.y}%` }}
                aria-hidden="true"
              >{label.text}</span>
            ))}
          </div>
          <p>Schematic · not a section or shade map</p>
        </div>
        <div className="seat-description" aria-live="polite">
          <h3>{area.name}</h3>
          <p>{area.feel}</p>
          <div className="shade-note">
            <strong>Sun & shade</strong>
            <p>{area.shade}</p>
          </div>
          <ExternalLink
            className="text-link"
            href="https://map.3ddigitalvenue.com/chicago-cubs-sloanpark"
          >
            Official seat map
          </ExternalLink>
        </div>
      </div>
      <p className="fine-print">
        The club does not guarantee shade in any seat. Date, weather and start
        time matter. Guidance: 2026 season.
      </p>
    </div>
  );
}
