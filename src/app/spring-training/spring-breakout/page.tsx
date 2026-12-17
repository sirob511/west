import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { formatChecked } from "@/data/site";
import { parts } from "@/data/schedule";
import { pageMetadata } from "@/lib/meta";
import { springBreakoutChecked, springBreakoutGames, springBreakoutBracket, springBreakoutSource } from "@/data/spring-breakout";

export const metadata = pageMetadata({ path: "/spring-training/spring-breakout" });

const rowClass = "border-b border-dashed border-sand-deep align-top";
const headingClass = "display border-b-[3px] border-double border-ink pb-2 text-3xl font-semibold";
const schedule = [...springBreakoutGames].sort((a, b) => a.date.localeCompare(b.date));

function DateCell({ date }: { date: string }) {
  const { weekday, monthShort, day } = parts(date);
  return (
    <td className="w-16 py-3 pr-2 sm:w-28 sm:pr-3">
      <time dateTime={date}>
        <span className="label block text-[0.72rem] text-ink-soft">{weekday}</span>
        <span className="display text-base font-semibold whitespace-nowrap sm:text-xl">{monthShort} {day}</span>
      </time>
    </td>
  );
}

export default function SpringBreakoutPage() {
  return (
    <article className="guide-wrap field-guide schedule-guide">
      <header className="guide-opening">
        <h1>2027 Spring Breakout in Arizona</h1>
        <p>See MLB clubs’ top prospects in a single-elimination tournament. The Cubs host the Angels’ prospects <strong>March 9 at Sloan Park</strong>.</p>
      </header>

      <section className="mb-10" aria-labelledby="announced-games">
        <h2 id="announced-games" className={headingClass}>Opening matchups</h2>
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Announced Arizona matchups. All teams are prospect squads. Times are local to Arizona.</caption>
          <thead className="sr-only sm:not-sr-only">
            <tr className="label text-[0.72rem] text-ink-soft">
              <th scope="col" className="py-2 pr-3 font-semibold">Date</th>
              <th scope="col" className="py-2 pr-3 font-semibold">Matchup</th>
              <th scope="col" className="hidden py-2 pr-3 font-semibold md:table-cell">Ballpark</th>
              <th scope="col" className="py-2 text-right font-semibold">Time (AZ)</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((game) => {
              const isCubs = game.home === "Cubs prospects";
              const matchup = `${game.away.replace(/ prospects$/, "")} at ${game.home.replace(/ prospects$/, "")}`;
              return (
                <tr key={game.id} className={`${rowClass}${isCubs ? " bg-[#f3e2c4]/45" : ""}`}>
                  <DateCell date={game.date} />
                  <td className="py-3 pr-2 sm:pr-3">
                    <p className="text-base font-semibold leading-tight sm:text-lg">{matchup}</p>
                    <p className="mt-1 text-sm text-ink-soft md:hidden">{game.venue}, {game.city}</p>
                    <p className="mt-1 text-sm text-ink-soft">
                      {game.ticket ? <ExternalLink href={game.ticket} className="text-link" compact aria-label={`Ticket info: ${matchup}`}>{game.ticketLabel ?? "Ticket info"}</ExternalLink> : "Tickets TBD"}
                    </p>
                  </td>
                  <td className="hidden py-3 pr-3 text-[0.95rem] md:table-cell">
                    {game.venue}<span className="block text-sm text-ink-soft">{game.city}</span>
                  </td>
                  <td className="py-3 pr-1 text-right sm:pr-2">
                    <span className="font-[family-name:var(--font-condensed)] text-base font-semibold whitespace-nowrap sm:text-lg" aria-label={game.firstPitch ? undefined : "First pitch to be determined"}>{game.firstPitch ?? "TBD"}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-3 text-sm text-ink-soft">All teams are prospect squads. Times are Arizona time.</p>
      </section>

      {springBreakoutBracket.map((round) => (
        <section key={round.id} className="mb-8" aria-labelledby={round.id}>
          <h2 id={round.id} className={headingClass}>{round.label}</h2>
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{round.label}: provisional Arizona bracket slots</caption>
            <thead className="sr-only sm:not-sr-only">
              <tr className="label text-[0.72rem] text-ink-soft">
                <th scope="col" className="py-2 pr-3 font-semibold">Date</th>
                <th scope="col" className="py-2 pr-3 font-semibold">Matchup</th>
                <th scope="col" className="hidden py-2 pr-3 font-semibold md:table-cell">Ballpark</th>
                <th scope="col" className="py-2 text-right font-semibold">Time (AZ)</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: round.games }, (_, index) => (
                <tr key={index} className={rowClass}>
                  <td className="w-16 py-3 pr-2 text-sm text-ink-soft sm:w-28 sm:pr-3" aria-label="Date to be determined">TBD</td>
                  <td className="py-3 pr-2 sm:pr-3">
                    <p className="text-base font-semibold leading-tight sm:text-lg">Game {index + 1}: TBD vs. TBD</p>
                    <p className="mt-1 text-sm text-ink-soft md:hidden">Ballpark TBD</p>
                    <p className="mt-1 text-sm text-ink-soft">Tickets TBD</p>
                  </td>
                  <td className="hidden py-3 pr-3 text-sm text-ink-soft md:table-cell" aria-label="Ballpark to be determined">TBD</td>
                  <td className="py-3 pr-1 text-right sm:pr-2">
                    <span className="font-[family-name:var(--font-condensed)] text-base font-semibold whitespace-nowrap sm:text-lg" aria-label="First pitch to be determined">TBD</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {round.id === "quarterfinals" && (
            <p className="mt-3 text-sm text-ink-soft">MLB’s preliminary data lists the D-backs against the Athletics or Giants prospects. The finalized bracket has not been announced.</p>
          )}
        </section>
      ))}

      <p className="text-sm text-ink-soft">
        Last checked <time dateTime={springBreakoutChecked}>{formatChecked(springBreakoutChecked)}</time>. We’ll add details as they’re confirmed.
        {" "}<ExternalLink href={springBreakoutSource} className="text-link" compact>MLB schedule data</ExternalLink>
      </p>
      <div className="gate-actions">
        <Link href="/sloan-park" className="text-link">Sloan Park visitor guide</Link>
        <Link href="/spring-training/2027" className="text-link">Regular Cubs spring training schedule</Link>
      </div>
    </article>
  );
}
