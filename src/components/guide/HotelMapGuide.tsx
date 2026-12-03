"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { HotelMapLocation } from "@/data/hotels";
import { hotelMapPaths } from "@/data/hotel-map-paths";
import { HotelDirectionArrow } from "./HotelDirectionArrow";

type HotelCard = { id: string; locationId: string; name: string; content: ReactNode };

/** All hotel details stay visible. Map and card selection only adds emphasis. */
export function HotelMapGuide({ locations, cards, notes, children }: {
  locations: HotelMapLocation[];
  cards: HotelCard[];
  notes: { locationId: string; content: ReactNode }[];
  children: ReactNode;
}) {
  const [selected, setSelected] = useState(locations[0].id);
  const [drawing, setDrawing] = useState(0);
  const routeMask = `hotel-route-${useId()}`;
  const controls = useRef<(HTMLButtonElement | null)[]>([]);

  function select(locationId: string, replay = false) {
    setSelected(locationId);
    if (replay) setDrawing((previous) => previous + 1);
  }

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": case "ArrowDown": next = (index + 1) % locations.length; break;
      case "ArrowLeft": case "ArrowUp": next = (index + locations.length - 1) % locations.length; break;
      case "Home": next = 0; break;
      case "End": next = locations.length - 1; break;
      default: return;
    }
    event.preventDefault();
    select(locations[next].id, true);
    controls.current[next]?.focus({ preventScroll: true });
  }

  function control(place: HotelMapLocation) {
    const index = locations.indexOf(place);
    const matching = cards.filter((card) => card.locationId === place.id);
    const className = place.edge ? "hotel-map-spillover" : "hotel-map-pin";
    const position = place.marker ? { left: `${place.marker.x}%`, top: `${place.marker.y}%` } : undefined;
    const label = <>
      {place.edge && <HotelDirectionArrow direction={place.edge} className="hotel-map-arrow-art" />}
      <span className="hotel-map-number" aria-hidden="true">{place.number}</span>
      {place.edge && <span className="hotel-map-spilloverLabel">
        <strong>{place.label}</strong>{" "}<span>~{place.minutes} min walk</span>
      </span>}
    </>;
    return <div key={place.id} className="hotel-map-controlWrap">
      <button
        type="button"
        id={`hotel-marker-${place.id}`}
        className={`${className} hotel-map-control`}
        style={position}
        aria-label={place.edge ? undefined : `${place.number}. ${place.label}, about ${place.minutes} minutes walking to Sloan Park`}
        aria-pressed={selected === place.id}
        tabIndex={selected === place.id ? 0 : -1}
        aria-controls={[`hotel-note-${place.id}`, ...matching.map((card) => `hotel-${card.id}`)].join(" ")}
        ref={(element) => { controls.current[index] = element; }}
        onClick={() => select(place.id, true)}
        onFocus={() => select(place.id)}
        onKeyDown={(event) => move(event, index)}
      >{label}</button>
      <noscript><a className={className} style={position} href={`#hotel-${matching[0].id}`} aria-label={place.edge ? undefined : place.label}>{label}</a></noscript>
    </div>;
  }

  return <div className="hotel-map-guide">
    <noscript><style>{`.hotel-map-control, .hotel-card-select, .hotel-map-note { display: none !important; }`}</style></noscript>
    <figure className="hotel-map-figure" aria-label="Hotels around Sloan Park">
      <div className="hotel-map-stage">
        <div className="hotel-map-artwork map-picture-column">
          <div className="hotel-map-picture orientation-picture">
            {children}
            <svg key={`${selected}-${drawing}`} className="hotel-map-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" data-animate={drawing > 0}>
              <defs><mask id={routeMask} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
                <path className="hotel-route-reveal" d={hotelMapPaths[selected]} pathLength="1" fill="none" stroke="white" strokeWidth="8" vectorEffect="non-scaling-stroke" />
              </mask></defs>
              <g mask={`url(#${routeMask})`}>
                <path className="hotel-route-paper" d={hotelMapPaths[selected]} fill="none" vectorEffect="non-scaling-stroke" />
                <path className="hotel-route-dashes" d={hotelMapPaths[selected]} fill="none" vectorEffect="non-scaling-stroke" />
              </g>
            </svg>
            <svg className="hotel-map-leaders" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {locations.filter((place) => place.anchor && place.marker).map((place) => <line
                key={place.id} x1={place.anchor!.x} y1={place.anchor!.y} x2={place.marker!.x} y2={place.marker!.y}
                data-active={selected === place.id}
              />)}
            </svg>
            {locations.filter((place) => place.anchor).map((place) => <span key={place.id} className="hotel-map-anchor" data-active={selected === place.id} style={{ left: `${place.anchor!.x}%`, top: `${place.anchor!.y}%` }} aria-hidden="true" />)}
            <span className="hotel-map-ballpark" aria-label="Sloan Park">S</span>
            {locations.filter((place) => !place.edge).map(control)}
          </div>
          <div className="hotel-map-mapKey">
            <span><b>S</b> Sloan Park</span>
            {locations.filter((place) => !place.edge).map((place) => <span key={place.id}><b>{place.number}</b> {place.label} · ~{place.minutes} min</span>)}
          </div>
        </div>
        <div className="hotel-map-edges">
          <div className="hotel-map-west">
            <h2>West · Tempe</h2>
            {locations.filter((place) => place.edge === "west").map(control)}
          </div>
          <div className="hotel-map-east">
            <h2>East · Mesa Riverview</h2>
            {locations.filter((place) => place.edge === "east").map(control)}
          </div>
        </div>
        <div className="hotel-map-note">
          {notes.map((note) => <div key={note.locationId}
            id={`hotel-note-${note.locationId}`} className="hotel-map-note-panel"
            data-active={selected === note.locationId}
            aria-hidden={selected !== note.locationId} inert={selected !== note.locationId}
          >{note.content}</div>)}
        </div>
      </div>
    </figure>
    <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {locations.find((place) => place.id === selected)?.label}. About {locations.find((place) => place.id === selected)?.minutes} minutes walking to Sloan Park.
    </p>
    <div className="hotel-map-cards">
      {cards.map((card) => <section
        key={card.id} id={`hotel-${card.id}`} className="hotel-map-card"
        data-active={selected === card.locationId} aria-labelledby={`hotel-heading-${card.id}`}
        onFocusCapture={() => select(card.locationId)}
      >
        {card.content}
        <button type="button" className="hotel-map-cardSelect hotel-card-select"
          aria-label={`Highlight ${card.name} on the map`} aria-pressed={selected === card.locationId}
          aria-controls={`hotel-marker-${card.locationId}`} onClick={() => select(card.locationId, true)} />
      </section>)}
    </div>
  </div>;
}
