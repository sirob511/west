"use client";
import { useState } from "react";
import { seatingAreas } from "@/data/sloan-park";
const choices = [
  {
    label: "More shade",
    index: 0,
    title: "An easier afternoon in the shade.",
    color: "#3c6655",
  },
  {
    label: "Close to the action",
    index: 1,
    title: "For the view from the infield.",
    color: "#bc6342",
  },
  {
    label: "A blanket on the lawn",
    index: 3,
    title: "Spread out. Settle in.",
    color: "#708549",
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
          <svg
            viewBox="0 0 460 330"
            role="img"
            aria-label={`Simplified ballpark diagram highlighting ${area.name}. Not a seat map.`}
          >
            <rect width="460" height="330" fill="#eeeede" />
            <path
              d="M230 265 57 105 Q230 -20 403 105Z"
              fill={selected === 2 ? "#7e984f" : "#c6cfb2"}
              stroke="#536752"
              strokeWidth="2"
            />
            <path d="m230 248-143-129q143-95 286 0Z" fill="#93ac78" />
            <path d="m230 248-63-58q63-70 126 0Z" fill="#c78c66" />
            <path d="m230 228-36-38 36-35 36 35Z" fill="#92ab78" />
            <path
              d="M105 138 230 252 355 138"
              fill="none"
              stroke="#fff9e9"
              strokeWidth="2"
            />
            <path
              d="M91 146 230 273 369 146"
              fill="none"
              stroke={selected === 1 ? "#bc6342" : "#d9c5ad"}
              strokeWidth="24"
            />
            <path
              d="M67 167 208 295q22 21 44 0l141-128"
              fill="none"
              stroke={selected === 0 ? "#3c6655" : "#b0bbb0"}
              strokeWidth="24"
            />
            <g fill="#fcf8eb">
              <rect
                x="225"
                y="151"
                width="8"
                height="8"
                transform="rotate(45 229 155)"
              />
              <rect
                x="190"
                y="186"
                width="8"
                height="8"
                transform="rotate(45 194 190)"
              />
              <rect
                x="262"
                y="186"
                width="8"
                height="8"
                transform="rotate(45 266 190)"
              />
              <path d="m226 228h8v5l-4 3-4-3Z" />
            </g>
            <rect x="197" y="46" width="66" height="28" fill="#315443" />
            <circle
              cx="230"
              cy="40"
              r="8"
              fill="#faf6e9"
              stroke="#315443"
              strokeWidth="2"
            />
            <text
              x="230"
              y="110"
              textAnchor="middle"
              fill="#334d3f"
              fontSize="13"
              fontFamily="sans-serif"
            >
              OUTFIELD LAWN
            </text>
          </svg>
          <p>Simplified orientation · not a section or shade map</p>
        </div>
        <div className="seat-description" aria-live="polite">
          <p className="eyebrow">{area.name}</p>
          <h3>{choice.title}</h3>
          <p>{area.feel}</p>
          <div className="shade-note">
            <strong>Sun & shade</strong>
            <p>{area.shade}</p>
          </div>
          <a
            rel="noopener noreferrer"
            target="_blank"
            className="text-link"
            href="https://map.3ddigitalvenue.com/chicago-cubs-sloanpark"
          >
            Open the official seat map
          </a>
        </div>
      </div>
      <p className="fine-print">
        The club does not guarantee shade in any seat. Date, weather and start
        time matter. Guidance: 2026 season.
      </p>
    </div>
  );
}
