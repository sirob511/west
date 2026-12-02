"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { OrientationLandmark } from "./OrientationMap";

/** Every answer stays visible; pins only highlight the corresponding place. */
export function MapHotspots({ landmarks, children, headingLevel = 2 }: {
  landmarks: readonly OrientationLandmark[];
  children: ReactNode;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const [selected, setSelected] = useState(0);
  const id = useId();
  const markers = useRef<(HTMLButtonElement | null)[]>([]);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": case "ArrowDown": next = (index + 1) % landmarks.length; break;
      case "ArrowLeft": case "ArrowUp": next = (index + landmarks.length - 1) % landmarks.length; break;
      case "Home": next = 0; break;
      case "End": next = landmarks.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    markers.current[next]?.focus({ preventScroll: true });
  }

  return (
    <div className="map-guide-layout" data-place-count={landmarks.length}>
      <noscript><style>{`
        .map-hotspot { display: none !important; }
      `}</style></noscript>
      <div className="map-picture-column">
        <div className="orientation-picture">
          {children}
          <div role="group" aria-label="Places on the map">
            {landmarks.map((place, index) => (
              <button
                key={place.number}
                className={`map-hotspot map-landmark map-landmark-${place.number}`}
                type="button"
                aria-label={`${place.number} ${place.label}`}
                aria-pressed={selected === index}
                aria-controls={`${id}-fact-${place.number}`}
                style={{ left: `${place.x}%`, top: `${place.y}%` }}
                ref={(button) => { markers.current[index] = button; }}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => move(event, index)}
              >
                <span className="map-marker">{place.number}</span>{" "}<span className="map-label">{place.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="map-place-facts" data-place-count={landmarks.length}>
        {landmarks.map((place, index) => (
          <section
            key={place.number}
            id={`${id}-fact-${place.number}`}
            className="map-place-fact"
            data-active={selected === index}
            aria-labelledby={`${id}-heading-${place.number}`}
          >
            <Heading id={`${id}-heading-${place.number}`}><span className="map-fact-number" aria-hidden="true">{place.number}</span>{place.label}</Heading>
            {place.highlights && <ul className="map-place-highlights">{place.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
            <p>{place.description}</p>
            {place.href && place.linkLabel && <Link href={place.href} className="text-link">{place.linkLabel}<span aria-hidden="true"> →</span></Link>}
          </section>
        ))}
      </div>
    </div>
  );
}
