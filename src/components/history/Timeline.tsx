import { history, type HistoryEvent } from "@/data/history";
import { SourceRefs } from "@/components/ui/Sources";

const eraColor: Record<HistoryEvent["era"], string> = {
  early: "#4f8ca3",
  mesa: "#9a5c0e",
  hohokam: "#a9452a",
  sloan: "#8e2f24",
};

/** Horizontal, scrollable "scorecard strip" for the homepage. */
export function TimelineStrip({ years }: { years?: string[] }) {
  const items = years ? history.filter((h) => years.includes(h.year)) : history;
  return (
    <div className="relative">
      <ol className="flex snap-x snap-mandatory gap-0 overflow-x-auto pb-4 [scrollbar-width:thin]" aria-label="Timeline (scrolls sideways)" tabIndex={0}>
        {items.map((h) => (
          <li key={h.year} className="relative w-64 shrink-0 snap-start border-l-2 border-ink pl-4 pr-6 pt-10 sm:w-72">
            <span className="absolute left-0 top-0 h-[3px] w-full" style={{ background: eraColor[h.era] }} aria-hidden />
            <span
              className="absolute -left-[9px] top-[-7px] h-4 w-4 rounded-full border-2 border-ink"
              style={{ background: eraColor[h.era] }}
              aria-hidden
            />
            <p className="display text-4xl font-semibold" style={{ color: eraColor[h.era] }}>
              {h.year}
            </p>
            <h3 className="mt-1 text-lg font-semibold leading-snug">{h.title}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{h.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Full vertical timeline for /history. */
export function TimelineFull() {
  return (
    <ol className="relative border-l-2 border-ink pl-8 sm:pl-12">
      {history.map((h) => (
        <li key={h.year + h.title} className="relative pb-12 last:pb-0" id={`y${h.year}`}>
          <span
            className="absolute -left-[calc(2rem+9px)] top-2 h-4 w-4 rounded-full border-2 border-ink sm:-left-[calc(3rem+9px)]"
            style={{ background: eraColor[h.era] }}
            aria-hidden
          />
          <p className="label text-[0.75rem] text-ink-soft">{h.date ?? h.year}</p>
          <h2 className="display mt-1 text-3xl font-semibold leading-tight">
            <span style={{ color: eraColor[h.era] }}>{h.year}</span> · {h.title}
          </h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">{h.body}</p>
          <SourceRefs ids={h.sources} className="mt-2" />
        </li>
      ))}
    </ol>
  );
}
