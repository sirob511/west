import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { ScheduleTable } from "@/components/schedule/ScheduleTable";
import { LaborNotice, TimesNotice } from "@/components/schedule/Notices";
import { SourceRefs } from "@/components/ui/Sources";
import { BookingLink } from "@/components/ui/BookingLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { games, homeGames, longDate, weekendHomeGames } from "@/data/schedule";

export const metadata = pageMetadata({ path: "/spring-training/2027" });
const faqs = [
  { q: "When does baseball spring training start in 2027?", a: "MLB’s published spring training game schedule starts Friday, February 19, 2027. The Cubs open that day at the Athletics in Mesa. These are game dates; player reporting dates and public practice times are separate. The lockout could affect the schedule." },
  { q: "When is the first Cubs home spring training game in 2027?", a: "The Cubs are scheduled to host the Cincinnati Reds at Sloan Park on Saturday, February 20, 2027. The date is subject to change during MLB’s labor dispute." },
  { q: "Where do the Cubs play spring training games?", a: "The Cubs play home spring training games at Sloan Park, 2330 W. Rio Salado Parkway in Mesa, Arizona. Away games are played at other Cactus League ballparks listed in the schedule." },
];
export default function Schedule2027Page() {
  return (
    <div className="guide-wrap field-guide schedule-guide">
      <header className="guide-opening">
        <h1>2027 Cubs spring training schedule</h1>
        <p>The Cubs open <strong>Friday, February 19</strong> at the Athletics. The first home game is <strong>Saturday, February 20 vs. the Reds</strong> at Sloan Park.</p>
      </header>
      <LaborNotice />
      <section aria-label="2027 Cubs game schedule">
        <div className="compact-section-heading schedule-heading">
          <h2>{homeGames.length} home games at Sloan Park</h2>
          <a className="text-link" download href="/spring-training/2027/cubs-spring-training-2027.ics">Add home games to your calendar</a>
        </div>
        <article className="guide-answer">
          <h2>Weekend Cubs home games for a Sloan Park trip</h2>
          <p>For two games in one weekend, start with the back-to-back February home dates. A March weekend with one home game leaves time for practice or an away ballpark.</p>
          <ul className="advice-list">
            {weekendHomeGames.map((game) => (
              <li key={game.date}>{longDate(game.date)} vs. {game.opponent}</li>
            ))}
          </ul>
          <Link href="/where-to-stay" className="text-link">Compare walkable hotels near Sloan Park</Link>
        </article>
        <ScheduleTable />
        <article className="guide-answer"><h2>Arizona start times</h2><TimesNotice /></article>
        <div className="gate-actions"><BookingLink id="tickets" className="text-link">Official Cubs tickets</BookingLink><Link href="/sloan-park#seating" className="text-link">Seats & shade</Link><Link href="/where-to-stay" className="text-link">Hotels near Sloan Park</Link></div>
      </section>
      <section className="faq-list" aria-label="2027 spring training questions">{faqs.map(f => <article key={f.q}><h2>{f.q}</h2><p>{f.a}</p></article>)}</section>
      <SourceRefs ids={["statsapi-2027", "mlb-2027-spring-release", "cubs-tickets"]} className="mt-6" />
      <p className="guide-sources">{games.length} published Cubs games. Confirm dates and start times with the club before traveling.</p>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </div>
  );
}
