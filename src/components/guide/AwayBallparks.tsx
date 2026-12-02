"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import map from "@/data/away-map.json";

type AwayPark = {
  id: string;
  name: string;
  city: string;
  teams: string[];
  address: string;
  officialUrl: string;
  quickFact: string;
  minutes: number;
  miles: number;
};

const positions = map.places as Record<string, { x: number; y: number }>;
const origin = positions["venue-4629"];

function directions(park: AwayPark) {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent("Sloan Park, 2330 W Rio Salado Pkwy, Mesa, AZ")}&destination=${encodeURIComponent(`${park.name}, ${park.address}`)}&travelmode=driving`;
}

/** All destinations stay visible. Selection connects the locator and park facts. */
export function AwayBallparks({ parks }: { parks: AwayPark[] }) {
  const [selected, setSelected] = useState(0);
  const markers = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const current = parks[selected];

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": case "ArrowDown": next = (index + 1) % parks.length; break;
      case "ArrowLeft": case "ArrowUp": next = (index + parks.length - 1) % parks.length; break;
      case "Home": next = 0; break;
      case "End": next = parks.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    markers.current[next]?.focus({ preventScroll: true });
  }

  return (
    <div className="away-layout">
      <noscript><style>{`.away-pin, .away-card-select, .away-map-selection { display: none !important; } .away-park[data-active="true"] { background: transparent; border-left-color: transparent; } .away-park[data-active="true"] .away-park-number { background: #294c41; }`}</style></noscript>
      <figure className="away-map">
        <div className="away-map-art">
          <Image src="/illustrations/cactus-league-watercolor.webp" alt="Watercolor locator map of the Phoenix area. Sloan Park is in Mesa on the east side of the Valley, with other Cactus League ballparks spread through Mesa, Scottsdale, Tempe, Phoenix, Glendale, Peoria, Goodyear and Surprise." width={1400} height={900} sizes="(max-width: 900px) 100vw, 620px" loading="eager" />
          <span className="away-map-north" aria-label="North is up">N ↑</span>
          <span className="away-origin" style={{ left: `${origin.x}%`, top: `${origin.y}%` }}><span aria-hidden="true">S</span><span className="sr-only">Sloan Park, your starting point</span></span>
          <span className="away-city away-city-phoenix">Phoenix</span>
          <span className="away-city away-city-mesa">Mesa</span>
          <span className="away-city away-city-scottsdale">Scottsdale</span>
          <noscript>{parks.map((park, index) => <span key={park.id} className="away-static-pin" style={{ left: `${positions[park.id].x}%`, top: `${positions[park.id].y}%` }} aria-hidden="true">{index + 1}</span>)}</noscript>
          <div role="group" aria-label="Away-game ballparks on the map">
            {parks.map((park, index) => (
              <button
                key={park.id}
                id={`${id}-pin-${park.id}`}
                type="button"
                className="away-pin"
                aria-label={`${index + 1}. ${park.name}, about ${park.minutes} minutes from Sloan Park`}
                aria-pressed={selected === index}
                aria-controls={`ballpark-${park.id}`}
                style={{ left: `${positions[park.id].x}%`, top: `${positions[park.id].y}%` }}
                ref={(button) => { markers.current[index] = button; }}
                onClick={() => setSelected(index)}
                onFocus={() => setSelected(index)}
                onKeyDown={(event) => move(event, index)}
              ><span aria-hidden="true">{index + 1}</span></button>
            ))}
          </div>
        </div>
        <figcaption>
          <div className="away-map-key"><span><b>S</b> Sloan Park · starting point</span><span>1–9 away ballparks</span></div>
          <div className="away-map-selection" aria-live="polite" aria-atomic="true">
            <span className="away-selection-number" aria-hidden="true">{selected + 1}</span>
            <p><strong>{current.name}</strong><span>About {current.minutes} min drive · {current.miles} miles</span></p>
          </div>
          <p className="away-map-credit">Illustrated regional locator. <ExternalLink compact href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</ExternalLink></p>
        </figcaption>
      </figure>
      <div className="away-parks" aria-label="Ballparks by driving time">
        {parks.map((park, index) => (
          <article key={park.id} id={`ballpark-${park.id}`} className="away-park" data-active={selected === index} aria-labelledby={`${id}-title-${park.id}`} onFocusCapture={() => setSelected(index)}>
            <div className="away-park-heading">
              <h2 id={`${id}-title-${park.id}`}><span className="away-park-number" aria-hidden="true">{index + 1}</span><ExternalLink compact href={park.officialUrl}>{park.name}</ExternalLink></h2>
              <p className="away-drive"><strong>{park.minutes}<span> min</span></strong><span>approx. drive</span></p>
            </div>
            <p className="away-teams">{park.teams.join(" · ")}</p>
            <p className="away-location">{park.city} · About {park.miles} miles from Sloan Park</p>
            <p className="away-quick-fact">{park.quickFact}</p>
            <p className="away-address">{park.address}</p>
            <div className="away-park-links"><ExternalLink href={directions(park)}>Driving directions</ExternalLink><ExternalLink href={park.officialUrl}>Ballpark info</ExternalLink></div>
            <button type="button" className="away-card-select" aria-label={`Highlight ${park.name} on the map`} aria-pressed={selected === index} aria-controls={`${id}-pin-${park.id}`} onClick={() => setSelected(index)} />
          </article>
        ))}
      </div>
      <p className="away-return"><Link href="/sloan-park">Back to Sloan Park</Link> for home games.</p>
    </div>
  );
}
