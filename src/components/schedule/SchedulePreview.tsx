import Link from "next/link";
import { homeGames, keyDates, parts } from "@/data/schedule";

/** Ticket-stub cards for the first home games, plus key dates. */
export function SchedulePreview({ count = 6 }: { count?: number }) {
  const list = homeGames.slice(0, count);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((g) => {
        const p = parts(g.date);
        return (
          <li key={g.id} className="ticket relative flex overflow-hidden">
            <div className="flex w-20 shrink-0 flex-col items-center justify-center border-r-2 border-dashed border-ink bg-brick py-3 text-paper">
              <span className="label text-[0.7rem] text-peach">{p.weekday}</span>
              <span className="display text-3xl font-semibold leading-none">{p.day}</span>
              <span className="label text-[0.7rem] text-peach">{p.monthShort}</span>
            </div>
            <div className="flex-1 px-4 py-3">
              <p className="label text-[0.68rem] text-terracotta">Sloan Park</p>
              <p className="display text-xl font-semibold leading-tight">vs. {g.opponent}</p>
              <p className="mt-1 font-[family-name:var(--font-condensed)] text-base font-semibold text-ink-soft">
                {g.localTime ?? "Time TBA"} <span className="text-xs font-normal">AZ time</span>
                {g.night ? <span className="label ml-2 rounded bg-navy px-1.5 py-0.5 text-[0.62rem] text-sunset">Night</span> : null}
              </p>
            </div>
            {/* ticket punch holes */}
            <span aria-hidden className="absolute -top-2 left-[4.6rem] h-4 w-4 rounded-full border-2 border-ink bg-paper" />
            <span aria-hidden className="absolute -bottom-2 left-[4.6rem] h-4 w-4 rounded-full border-2 border-ink bg-paper" />
          </li>
        );
      })}
    </ul>
  );
}

export function KeyDates({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  const paper = tone === "paper";
  return (
    <dl className="grid gap-px overflow-hidden rounded border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
      {keyDates.map((k) => {
        const p = parts(k.date);
        return (
          <div key={k.date} className={`${paper ? "bg-navy text-paper" : "bg-paper"} p-4`}>
            <dt className={`label text-[0.72rem] ${paper ? "text-sunset" : "text-terracotta"}`}>{k.label}</dt>
            <dd className="display mt-1 text-2xl font-semibold">
              {p.weekday}., {p.month} {p.day}
            </dd>
            <dd className={`mt-1 text-sm ${paper ? "text-paper/80" : "text-ink-soft"}`}>{k.detail}</dd>
          </div>
        );
      })}
    </dl>
  );
}

export function ScheduleLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href="/spring-training/2027" className="btn btn-primary">
        Full 2027 schedule
      </Link>
      <a href="/spring-training/2027/cubs-spring-training-2027.ics" className="btn btn-secondary" download>
        Add home games to your calendar
      </a>
    </div>
  );
}
