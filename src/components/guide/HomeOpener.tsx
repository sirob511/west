import Link from "next/link";
import { homeGames, parts } from "@/data/schedule";
export function HomeOpener() {
  const game = homeGames[0];
  const date = parts(game.date);
  return (
    <Link href="/spring-training/2027" className="home-opener">
      <span className="opener-label">First home game</span>
      <time dateTime={game.date}>{date.monthShort} {date.day}</time>
      <span className="opener-place">{date.weekday} · Sloan Park</span>
      <strong>Cubs vs. {game.opponentShort}</strong>
      <span className="opener-link">2027 schedule</span>
      <span className="sr-only">Scheduled date; subject to change.</span>
    </Link>
  );
}
