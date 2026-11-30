"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Category, MapPlace } from "@/lib/places";
import { CategoryIcon } from "@/components/illustrations/CategoryIcon";

type Props = {
  places: MapPlace[];
  categories: Record<Category, { label: string; plural: string; color: string }>;
  areaLabels: { text: string; x: number; y: number; size: "lg" | "md" }[];
  width: number;
  height: number;
  initialId?: string;
  priority?: boolean;
};

export function NeighborhoodMap({ places, categories, areaLabels, width, height, initialId = "sloan-park", priority = false }: Props) {
  const [activeId, setActiveId] = useState<string | null>(initialId);
  const [hidden, setHidden] = useState<Set<Category>>(new Set());
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const active = places.find((p) => p.id === activeId) ?? null;
  const usedCategories = useMemo(() => Array.from(new Set(places.map((p) => p.category))), [places]);
  const numbered = useMemo(() => places.map((p, i) => ({ ...p, n: i + 1 })), [places]);

  // On narrow screens the map pans horizontally; start centered on the ballpark.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const target = places.find((p) => p.id === initialId);
    if (!target) return;
    el.scrollLeft = (target.x / 100) * el.scrollWidth - el.clientWidth / 2;
  }, [places, initialId]);

  const toggle = (c: Category) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c);
      else next.add(c);
      return next;
    });

  return (
    <div className="ticket overflow-hidden">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 border-b-2 border-ink bg-cream px-3 py-2.5 sm:px-4">
        <span className="label mr-1 text-[0.72rem] text-ink-soft">Show</span>
        {usedCategories.map((c) => {
          const on = !hidden.has(c);
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(c)}
              className={`label inline-flex min-h-9 items-center gap-1.5 rounded-full border-2 px-3 py-1 text-[0.75rem] transition-colors ${
                on ? "border-ink bg-paper text-ink" : "border-ink/30 bg-transparent text-ink-soft line-through"
              }`}
            >
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: categories[c].color }} aria-hidden />
              {categories[c].plural}
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[1fr_22rem]">
        {/* Map canvas */}
        <div ref={scrollRef} className="relative flex items-center overflow-x-auto overscroll-x-contain bg-cream" tabIndex={-1}>
          <div className="relative w-full min-w-[880px] lg:min-w-0" style={{ aspectRatio: `${width} / ${height}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static vector map; next/image adds nothing for SVG */}
            <img
              src="/maps/wrigleyville-west-base.svg"
              alt=""
              width={width}
              height={height}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              className="absolute inset-0 h-full w-full select-none"
              draggable={false}
            />
            {/* Artistic area labels */}
            {areaLabels.map((l) => (
              <span
                key={l.text}
                aria-hidden
                className={`display pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap italic text-navy/80 ${
                  l.size === "lg" ? "text-xl" : "text-[0.95rem]"
                }`}
                style={{ left: `${l.x}%`, top: `${l.y}%`, textShadow: "0 0 3px #f6ecd6, 0 0 6px #f6ecd6" }}
              >
                {l.text}
              </span>
            ))}
            {/* Pins */}
            <ul className="absolute inset-0" aria-label="Places on the map">
              {numbered.map((p) => {
                if (hidden.has(p.category)) return null;
                const isActive = p.id === activeId;
                return (
                  <li key={p.id} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                    <button
                      type="button"
                      onClick={() => setActiveId(p.id)}
                      aria-controls={panelId}
                      aria-pressed={isActive}
                      className={`group absolute -translate-x-1/2 -translate-y-full focus-visible:outline-none ${isActive ? "z-20" : "z-10 hover:z-30 focus-visible:z-30"}`}
                    >
                      <span
                        className={`flex items-center justify-center rounded-full border-2 border-ink font-[family-name:var(--font-condensed)] font-bold text-paper shadow-[2px_2px_0_0_#22252b] transition-transform group-hover:-translate-y-0.5 group-focus-visible:ring-4 group-focus-visible:ring-navy/50 ${
                          isActive ? "h-10 w-10 scale-110 text-base" : "h-8 w-8 text-sm"
                        }`}
                        style={{ background: categories[p.category].color }}
                      >
                        {p.n}
                      </span>
                      <span className="sr-only">. </span>
                      <span aria-hidden className="mx-auto block h-2.5 w-0.5 bg-ink" />
                      <span
                        className={`label pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-0.5 text-[0.7rem] text-paper transition-opacity ${
                          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                        }`}
                      >
                        {p.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {/* Compass */}
            <div className="pointer-events-none absolute right-3 top-3 flex flex-col items-center rounded-full border-2 border-ink bg-paper/90 px-2 py-1.5" aria-hidden>
              <span className="label text-[0.65rem] leading-none">N</span>
              <svg viewBox="0 0 10 16" className="h-4 w-2.5">
                <path d="M5 0 L9 16 L5 12 L1 16 Z" fill="#8e2f24" />
              </svg>
            </div>
          </div>
        </div>

        {/* Detail panel */}
        <div id={panelId} aria-live="polite" className="border-t-2 border-ink bg-paper p-5 lg:border-l-2 lg:border-t-0">
          {active ? (
            <article>
              <p className="label flex items-center gap-2 text-[0.75rem]" style={{ color: categories[active.category].color }}>
                <CategoryIcon category={active.category} className="h-5 w-5" />
                {categories[active.category].label}
                {!active.public ? <span className="rounded bg-ink px-1.5 py-0.5 text-[0.65rem] text-paper">Not open to the public</span> : null}
              </p>
              <h3 className="display mt-2 text-2xl font-semibold leading-tight">{active.name}</h3>
              <p className="mt-1 text-sm text-ink-soft">{active.address}</p>
              {active.walk ? (
                <p className="mt-3 inline-flex items-center gap-2 rounded border border-ink/25 bg-cream px-2.5 py-1 text-sm">
                  <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                    <circle cx="9" cy="2.5" r="1.6" fill="currentColor" />
                    <path d="M8 5 L6 9 L8 11 L7 15 M8 5 L10 8 L12 9 M6 9 L4 12" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                  </svg>
                  About {active.walk.minutes} min walk from Sloan Park ({active.walk.miles} mi)
                </p>
              ) : null}
              <p className="mt-3 leading-relaxed">{active.summary}</p>
              {active.details.length ? (
                <ul className="mt-3 space-y-1.5 text-[0.95rem] text-ink-soft">
                  {active.details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span aria-hidden className="text-brick">›</span>
                      {d}
                    </li>
                  ))}
                </ul>
              ) : null}
              {active.link ? (
                <Link href={active.link.href} className="link mt-4 inline-block font-semibold">
                  {active.link.label} →
                </Link>
              ) : null}
            </article>
          ) : (
            <p className="text-ink-soft">Choose a numbered pin to learn about a place.</p>
          )}
          <p className="mt-6 border-t border-dashed border-sand-deep pt-3 text-xs leading-relaxed text-ink-soft">
            Streets, parks, water and buildings are drawn to scale from OpenStreetMap data. Area names in italics are artistic labels. Walking times are estimates.
          </p>
        </div>
      </div>
      <p className="border-t-2 border-ink bg-cream px-4 py-2 text-xs text-ink-soft lg:hidden">Swipe the map sideways to see more.</p>
    </div>
  );
}
