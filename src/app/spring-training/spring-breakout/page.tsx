import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { formatChecked } from "@/data/site";
import { pageMetadata } from "@/lib/meta";
import { springBreakoutChecked, springBreakoutGames, springBreakoutLaterRounds, springBreakoutSource } from "@/data/spring-breakout";
import styles from "./page.module.css";

export const metadata = pageMetadata({ path: "/spring-training/spring-breakout" });

function formatGameDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short", month: "short", day: "numeric", timeZone: "UTC",
  }).format(new Date(`${iso}T12:00:00Z`));
}

export default function SpringBreakoutPage() {
  return (
    <article className={`guide-wrap field-guide ${styles.page}`}>
      <header className="guide-opening">
        <h1>2027 Spring Breakout in Arizona</h1>
        <p>Watch MLB clubs’ top prospects face off in a single-elimination tournament. The Cubs open against the Angels’ prospects on <strong>March 9 at Sloan Park</strong>.</p>
      </header>

      <section aria-labelledby="announced-games">
        <h2 id="announced-games" className={styles.sectionTitle}>Opening matchups</h2>
        <p className={styles.note}>These are the games on MLB’s Arizona schedule so far. First pitch and ticket details may change. Times are local to Arizona.</p>
        <ul className={styles.games}>
          {springBreakoutGames.map((game) => (
            <li key={game.id} className={styles.game}>
              <div>
                <h3>{game.away} at {game.home}</h3>
                <p>{game.venue}, {game.city}</p>
              </div>
              <div>
                <p><time dateTime={game.date}>{formatGameDate(game.date)}</time> · {game.firstPitch ?? "Time TBD"}</p>
                {game.ticket ? <ExternalLink href={game.ticket} compact aria-label={`Tickets: ${game.away} at ${game.home}`}>{game.ticketLabel ?? "Ticket info"}</ExternalLink> : <p>Tickets TBD</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="later-rounds" className={styles.later}>
        <h2 id="later-rounds" className={styles.sectionTitle}>Later rounds</h2>
        <p className={styles.note}>MLB’s schedule lists the dates below provisionally. Venues, start times and tickets are TBD.</p>
        <ul className={styles.rounds}>
          {springBreakoutLaterRounds.map((round) => (
            <li key={round.label}>
              <time dateTime={round.date}>{formatGameDate(round.date)}</time>
              <span><strong>{round.label}</strong> · {round.matchups}</span>
            </li>
          ))}
        </ul>
      </section>

      <p className={styles.notes}>
        Last checked <time dateTime={springBreakoutChecked}>{formatChecked(springBreakoutChecked)}</time>. We’ll update this list as details are confirmed.
        {" "}<ExternalLink href={springBreakoutSource} compact>MLB schedule data</ExternalLink>
      </p>
      <p className={styles.notes}>
        <Link href="/sloan-park" className="text-link">Sloan Park visitor guide</Link>
        {" · "}<Link href="/spring-training/2027" className="text-link">Regular Cubs spring training schedule</Link>
      </p>
    </article>
  );
}
