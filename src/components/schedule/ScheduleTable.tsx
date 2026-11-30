import { games, homeGames, awayGames, parts, driveTo, type Game } from "@/data/schedule";
import { ScheduleFilter } from "./ScheduleFilter";

function groupByMonth(list: Game[]) {
  const map = new Map<string, Game[]>();
  for (const g of list) {
    const key = g.date.slice(0, 7);
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(g);
  }
  return [...map.entries()];
}

export function HomeAwayBadge({ home }: { home: boolean }) {
  return home ? (
    <span className="label inline-flex items-center rounded border-2 border-brick bg-brick px-1.5 py-0.5 text-[0.68rem] text-paper">Home</span>
  ) : (
    <span className="label inline-flex items-center rounded border-2 border-navy px-1.5 py-0.5 text-[0.68rem] text-navy">Away</span>
  );
}

export function ScheduleTable() {
  return (
    <ScheduleFilter counts={{ all: games.length, home: homeGames.length, away: awayGames.length }}>
      {groupByMonth(games).map(([month, list]) => {
        const label = parts(list[0].date).month === "Feb." ? "February 2027" : "March 2027";
        return (
          <section key={month} aria-label={label} className="mb-10">
            <h3 className="display flex items-baseline gap-3 border-b-[3px] border-double border-ink pb-2 text-3xl font-semibold">
              {label}
            </h3>
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Cubs spring training games, {label}. Times are Arizona time.</caption>
              <thead className="sr-only sm:not-sr-only">
                <tr className="label text-[0.72rem] text-ink-soft">
                  <th scope="col" className="py-2 pr-3 font-semibold">Date</th>
                  <th scope="col" className="py-2 pr-3 font-semibold">Game</th>
                  <th scope="col" className="hidden py-2 pr-3 font-semibold md:table-cell">Ballpark</th>
                  <th scope="col" className="py-2 text-right font-semibold">Time (AZ)</th>
                </tr>
              </thead>
              <tbody>
                {list.map((g) => {
                  const p = parts(g.date);
                  const drive = g.home ? null : driveTo(g.venue);
                  return (
                    <tr
                      key={g.id}
                      data-home={g.home ? "true" : "false"}
                      className={`border-b border-dashed border-sand-deep align-top ${g.home ? "bg-[#f3e2c4]/45" : ""}`}
                    >
                      <td className="w-20 py-3 pr-3 sm:w-28">
                        <span className="label block text-[0.72rem] text-ink-soft">{p.weekday}</span>
                        <span className="display text-xl font-semibold">
                          {p.monthShort} {p.day}
                        </span>
                      </td>
                      <td className="py-3 pr-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <HomeAwayBadge home={g.home} />
                          <span className="text-lg font-semibold leading-tight">
                            {g.home ? "vs." : "at"} {g.opponent}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-ink-soft md:hidden">
                          {g.venue}, {g.city}
                          {drive ? ` · ~${drive.minutes} min drive` : ""}
                        </p>
                        {g.splitSquad || g.night ? (
                          <p className="mt-1 flex flex-wrap gap-2">
                            {g.night ? <span className="label rounded bg-navy px-1.5 py-0.5 text-[0.65rem] text-sunset">Night game</span> : null}
                            {g.splitSquad ? <span className="label rounded bg-sand px-1.5 py-0.5 text-[0.65rem] text-ink">Split-squad day</span> : null}
                          </p>
                        ) : null}
                      </td>
                      <td className="hidden py-3 pr-3 text-[0.95rem] md:table-cell">
                        {g.venue}
                        <span className="block text-sm text-ink-soft">
                          {g.city}
                          {drive ? ` · about ${drive.minutes} min drive from Sloan Park` : g.home ? " · Wrigleyville West" : ""}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <span className="font-[family-name:var(--font-condensed)] text-lg font-semibold whitespace-nowrap">{g.localTime ?? "TBA"}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        );
      })}
    </ScheduleFilter>
  );
}
