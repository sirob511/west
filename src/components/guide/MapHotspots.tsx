"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { OrientationLandmark } from "./OrientationMap";

/** Every answer stays visible; pins only highlight the corresponding place. */
export function MapHotspots({ landmarks, children, headingLevel = 2, legend }: {
  landmarks: readonly OrientationLandmark[];
  children: ReactNode;
  headingLevel?: 2 | 3;
  legend?: ReactNode;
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
        .map-hotspot, .map-fact-select { display: none !important; }
      `}</style></noscript>
      <div className="map-picture-column">
        <div className="orientation-picture">
          {children}
          <noscript>
            <div aria-hidden="true">
              {landmarks.map((place) => (
                <span key={place.number} className="map-landmark map-static-marker" data-shade={place.shade?.tone} style={{ left: `${place.x}%`, top: `${place.y}%` }}>
                  <span className="map-marker">{place.number}</span>
                </span>
              ))}
            </div>
          </noscript>
          <div role="group" aria-label="Places on the map">
            {landmarks.map((place, index) => (
              <button
                key={place.number}
                id={`${id}-marker-${place.number}`}
                className={`map-hotspot map-landmark map-landmark-${place.number}`}
                type="button"
                aria-label={`${place.number} ${place.label}${place.shade ? `, ${place.shade.label}` : ""}`}
                data-shade={place.shade?.tone}
                aria-pressed={selected === index}
                aria-controls={`${id}-fact-${place.number}`}
                style={{ left: `${place.x}%`, top: `${place.y}%` }}
                ref={(button) => { markers.current[index] = button; }}
                onClick={() => setSelected(index)}
                onFocus={() => setSelected(index)}
                onKeyDown={(event) => move(event, index)}
              >
                <span className="map-marker" aria-hidden="true">{place.number}</span>
              </button>
            ))}
          </div>
        </div>
        {legend}
      </div>
      <div className="map-place-facts" data-place-count={landmarks.length}>
        {landmarks.map((place, index) => (
          <section
            key={place.number}
            id={`${id}-fact-${place.number}`}
            className="map-place-fact"
            data-active={selected === index}
            aria-labelledby={`${id}-heading-${place.number}`}
            onFocusCapture={() => setSelected(index)}
          >
            <Heading id={`${id}-heading-${place.number}`}>
              <span className="map-fact-number" aria-hidden="true">{place.number}</span>
              {place.href ? <Link href={place.href}>{place.label}</Link> : place.label}
            </Heading>
            {place.shade && <span className="park-shade-tag" data-shade={place.shade.tone}>{place.shade.label}</span>}
            {place.highlights && <ul className="map-place-highlights">{place.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
            <p>{place.description}</p>
            {place.href && place.linkLabel && <Link href={place.href} className="text-link">{place.linkLabel}<span aria-hidden="true"> →</span></Link>}
            <button
              type="button"
              className="map-fact-select"
              aria-label={`Highlight ${place.label} on the map`}
              aria-pressed={selected === index}
              aria-controls={`${id}-marker-${place.number}`}
              onClick={() => setSelected(index)}
            />
          </section>
        ))}
      </div>
    </div>
  );
}
