"use client";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Category, MapPlace } from "@/lib/places";
import { CategoryIcon } from "@/components/illustrations/CategoryIcon";
import { GuideArt } from "@/components/illustrations/GuideArt";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { BookingLink } from "@/components/ui/BookingLink";
type Props = {
  places: MapPlace[];
  categories: Record<
    Category,
    { label: string; plural: string; color: string }
  >;
  areaLabels: { text: string; x: number; y: number; size: "lg" | "md" }[];
  width: number;
  height: number;
  initialId?: string;
  priority?: boolean;
};
export function NeighborhoodMap({
  places,
  categories,
  areaLabels,
  width,
  height,
  initialId = "sloan-park",
  priority = false,
}: Props) {
  const [activeId, setActiveId] = useState<string | null>(initialId);
  const [hidden, setHidden] = useState<Set<Category>>(new Set());
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const active = places.find((p) => p.id === activeId) ?? null;
  const usedCategories = useMemo(
    () => Array.from(new Set(places.map((p) => p.category))),
    [places],
  );
  const numbered = useMemo(
    () => places.map((p, i) => ({ ...p, n: i + 1 })),
    [places],
  );
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const target = places.find((p) => p.id === initialId);
    if (target)
      el.scrollLeft = (target.x / 100) * el.scrollWidth - el.clientWidth / 2;
  }, [places, initialId]);
  function toggle(c: Category) {
    const next = new Set(hidden);
    if (next.has(c)) next.delete(c);
    else next.add(c);
    setHidden(next);
    if (active && next.has(active.category))
      setActiveId(places.find((p) => !next.has(p.category))?.id ?? null);
  }
  function select(id: string) {
    setActiveId(id);
    const p = places.find((p) => p.id === id);
    const el = scrollRef.current;
    if (p && el && el.scrollWidth > el.clientWidth)
      el.scrollLeft = (p.x / 100) * el.scrollWidth - el.clientWidth / 2;
  }
  return (
    <div className="neighborhood-explorer">
      <div
        className="map-filters"
        role="group"
        aria-label="Show place categories"
      >
        <span>Explore</span>
        <button
          type="button"
          aria-pressed={hidden.size === 0}
          onClick={() => {
            setHidden(new Set());
            if (!activeId) setActiveId(initialId);
          }}
        >
          All places
        </button>
        {usedCategories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={!hidden.has(c)}
            onClick={() => toggle(c)}
          >
            <CategoryIcon category={c} className="h-4 w-4" />
            {categories[c].plural}
          </button>
        ))}
      </div>
      <div className="map-layout">
        <div className="map-stage">
          <div
            ref={scrollRef}
            className="map-scroll"
            tabIndex={0}
            role="region"
            aria-label="Neighborhood map. Scroll sideways on small screens."
          >
            <div
              className="map-canvas"
              style={{ aspectRatio: `${width} / ${height}` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- local static vector base map */}
              <img
                src="/maps/wrigleyville-west-base.svg"
                alt=""
                width={width}
                height={height}
                loading={priority ? "eager" : "lazy"}
                draggable={false}
                className="map-base"
              />
              {areaLabels.map((l) => (
                <span
                  key={l.text}
                  className={`map-area map-area-${l.size}`}
                  aria-hidden="true"
                  style={{ left: `${l.x}%`, top: `${l.y}%` }}
                >
                  {l.text}
                </span>
              ))}
              <ul className="map-pins" aria-label="Places on the map">
                {numbered
                  .filter((p) => !hidden.has(p.category))
                  .map((p) => (
                    <li key={p.id} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                      <button
                        type="button"
                        className="map-pin"
                        data-place={p.id}
                        aria-label={`${p.n}. ${p.name}`}
                        aria-pressed={activeId === p.id}
                        aria-controls={panelId}
                        onClick={() => select(p.id)}
                      >
                        <span className={`map-pin-face pin-${p.category}`}>
                          <CategoryIcon category={p.category} />
                        </span>
                        <span className="map-pin-label">{p.name}</span>
                      </button>
                    </li>
                  ))}
              </ul>
              <div className="map-compass" aria-hidden="true">
                <span>N</span>
                <svg viewBox="0 0 20 30">
                  <path d="m10 1 8 27-8-5-8 5Z" fill="#3c5b48" />
                  <path d="m10 1v22l-8 5Z" fill="#b78c60" />
                </svg>
              </div>
              <span className="map-location" aria-hidden="true">
                Wrigleyville West
                <br />
                <i>Mesa, Arizona</i>
              </span>
            </div>
          </div>
          <p className="map-hint">
            Select a landmark to open its field note. On small screens, swipe
            the map or choose a place below.
          </p>
          <div
            className="map-place-picker"
            role="group"
            aria-label="Choose a place"
          >
            {numbered
              .filter((p) => !hidden.has(p.category))
              .map((p) => (
                <button
                  key={p.id}
                  aria-pressed={p.id === activeId}
                  onClick={() => select(p.id)}
                  type="button"
                >
                  {p.name}
                </button>
              ))}
          </div>
        </div>
        <div id={panelId} className="map-place-panel" aria-live="polite">
          {active ? (
            <article>
              {active.id === "sloan-park" ? (
                <PlacePhoto eager={priority} />
              ) : active.id === "riverview-park" ? (
                <PlacePhoto place="park" eager={priority} />
              ) : (
                <figure>
                  <GuideArt
                    eager={priority}
                    scene={
                      active.category === "park"
                        ? "park"
                        : active.category === "hotel"
                          ? "stay"
                          : active.category === "shopping"
                            ? "food"
                            : "ballpark"
                    }
                  />
                  <figcaption className="map-art-credit">
                    Travel illustration · see the linked provider for property photos
                  </figcaption>
                </figure>
              )}
              <div className="map-place-copy">
                <p className="eyebrow">
                  {categories[active.category].label}
                  {!active.public ? " · Private facility" : ""}
                </p>
                <h3>{active.name}</h3>
                <p className="place-address">{active.address}</p>
                {active.walk && (
                  <span className="walk-tag">
                    About {active.walk.minutes} min walk · {active.walk.miles}{" "}
                    mi
                  </span>
                )}
                <p className="place-summary">{active.summary}</p>
                {active.details.length > 0 && (
                  <ul>
                    {active.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
                <div className="map-place-actions">
                  {active.link && (
                    <Link className="text-link" href={active.link.href}>
                      {active.link.label}
                    </Link>
                  )}
                  {["courtyard", "sheraton", "hyatt-place"].includes(
                    active.id,
                  ) && (
                    <BookingLink
                      id={
                        active.id === "hyatt-place"
                          ? "hyatt"
                          : (active.id as "courtyard" | "sheraton")
                      }
                      className="btn btn-primary"
                    >
                      Check rooms
                    </BookingLink>
                  )}
                  <a rel="noopener noreferrer" target="_blank"
                    className="text-link"
                    href={`https://www.google.com/maps/search/?api=1&query=${active.lat},${active.lng}`}
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </article>
          ) : (
            <div className="map-empty">
              <h3>Choose a category to explore.</h3>
              <p>Turn on a filter above to see places on the map.</p>
              <button
                className="btn btn-primary"
                type="button"
                onClick={() => {
                  setHidden(new Set());
                  setActiveId(initialId);
                }}
              >
                Show all places
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
