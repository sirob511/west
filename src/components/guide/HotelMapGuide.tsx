"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { HotelMapLocation } from "@/data/hotels";
import { HotelDirectionArrow } from "./HotelDirectionArrow";
import { HotelMapRoute } from "./HotelMapRoute";

type HotelCard = { id: string; locationId: string; name: string; content: ReactNode };

/** All hotel details stay visible. Map and card selection only adds emphasis. */
export function HotelMapGuide({ locations, cards, notes, comparison, children }: {
  locations: HotelMapLocation[];
  cards: HotelCard[];
  notes: { locationId: string; content: ReactNode; mobileAlternatives?: { id: string; number: number; label: string; content: ReactNode }[] }[];
  comparison: ReactNode;
  children: ReactNode;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [drawing, setDrawing] = useState(0);
  const [mobileSelection, setMobileSelection] = useState<string | null>(null);
  const mobileNote = notes.find((note) => note.locationId === mobileSelection)
    ?? notes.flatMap((note) => note.mobileAlternatives ?? []).find((note) => note.id === mobileSelection);
  const controls = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedPlace = locations.find((place) => place.id === selected);

  function select(locationId: string, replay = false) {
    // Focusing a hotel card on mobile must not change the desktop selection.
    if (!window.matchMedia("(min-width: 1101px)").matches) return;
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
      <span className="hotel-map-number" aria-hidden="true">{place.numberLabel ?? place.number}</span>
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
        tabIndex={(selected === place.id || (selected === null && index === 0)) ? 0 : -1}
        aria-controls={[`hotel-note-${place.id}`, ...matching.map((card) => `hotel-${card.id}`)].join(" ")}
        ref={(element) => { controls.current[index] = element; }}
        onClick={() => select(place.id, true)}
        onFocus={() => select(place.id)}
        onKeyDown={(event) => move(event, index)}
      >{label}</button>
      <noscript><a className={className} style={position} href={`#hotel-${matching[0].id}`} aria-label={place.edge ? undefined : place.label}>{label}</a></noscript>
    </div>;
  }

  function mobileControl(place: HotelMapLocation) {
    const edge = place.edge;
    return <button
      type="button" key={place.id}
      className={edge ? "hotel-map-mobile-direction" : "hotel-map-pin hotel-map-mobile-pin"}
      aria-label={`View ${place.label} hotel details${edge ? `, ${edge} of Sloan Park` : ""}`}
      aria-pressed={mobileSelection === place.id}
      aria-controls="hotel-map-mobile-note"
      onClick={() => setMobileSelection(place.id)}
      style={place.marker ? { left: `${place.marker.x}%`, top: `${place.marker.y}%` } : undefined}
    >
      <span className="hotel-map-number" aria-hidden="true">
        {place.numberLabel ?? place.number}
      </span>
    </button>;
  }

  function mobileEdgeControls(edge: "west" | "east") {
    return locations.filter((place) => place.edge === edge).flatMap((place) => {
      const alternatives = notes.find((note) => note.locationId === place.id)?.mobileAlternatives;
      return alternatives
        ? alternatives.map(({ id, number, label }) => mobileControl({ id, number, label, minutes: place.minutes, edge }))
        : [mobileControl(place)];
    });
  }

  return <div className="hotel-map-guide">
    <noscript><style>{`.hotel-map-control, .hotel-map-mobile-pin, .hotel-map-mobile-directions, .hotel-card-select, .hotel-map-note { display: none !important; }`}</style></noscript>
    <figure className="hotel-map-figure" aria-label="Hotels around Sloan Park">
      <div className="hotel-map-stage">
        <div className="hotel-map-artwork map-picture-column">
          <div className="hotel-map-picture orientation-picture">
            {children}
            <HotelMapRoute locationId={selected} replay={drawing} />
            <svg className="hotel-map-leaders" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {locations.filter((place) => place.anchor && place.marker).map((place) => <line
                key={place.id} x1={place.anchor!.x} y1={place.anchor!.y} x2={place.marker!.x} y2={place.marker!.y}
                data-active={selected === place.id}
              />)}
            </svg>
            {locations.filter((place) => place.anchor).map((place) => <span key={place.id} className="hotel-map-anchor" data-active={selected === place.id} style={{ left: `${place.anchor!.x}%`, top: `${place.anchor!.y}%` }} aria-hidden="true" />)}
            <span className="hotel-map-ballpark" role="img" aria-label="Sloan Park, home of the Chicago Cubs" />
            {locations.filter((place) => !place.edge).map(control)}
            {locations.filter((place) => place.marker).map(mobileControl)}
            <div className="hotel-map-mobile-directions" role="group" aria-label="Hotels beyond the map">
              <div className="hotel-map-direction-group">
                <span className="hotel-map-edge-arrow" aria-hidden="true">←</span>
                {mobileEdgeControls("west")}
              </div>
              <div className="hotel-map-direction-group">
                {mobileEdgeControls("east")}
                <span className="hotel-map-edge-arrow" aria-hidden="true">→</span>
              </div>
            </div>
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
        <div className="hotel-map-note" data-selected={selected !== null}>
          <div className="hotel-map-note-empty" data-active={selected === null}
            aria-hidden={selected !== null} inert={selected !== null}>
            <h2>Choose a hotel</h2>
            <p>See its walking time, hotel details and booking links here.</p>
          </div>
          {notes.map((note) => <div key={note.locationId}
            id={`hotel-note-${note.locationId}`} className="hotel-map-note-panel"
            data-active={selected === note.locationId}
            aria-hidden={selected !== note.locationId} inert={selected !== note.locationId}
          >
            {selected === note.locationId && <span key={drawing} className="hotel-note-feedback" aria-hidden="true" />}
            {note.content}
          </div>)}
        </div>
      </div>
      <div id="hotel-map-mobile-note" className="hotel-map-mobile-note" role="region" aria-label="Selected hotel" aria-live="polite">
        {mobileNote?.content}
      </div>
    </figure>
    <p className="sr-only hotel-map-status" role="status" aria-live="polite" aria-atomic="true">
      {selectedPlace ? `${selectedPlace.label}. About ${selectedPlace.minutes} minutes walking to Sloan Park.` : ""}
    </p>
    {comparison}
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
