import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/ui/PageHero";
import { ScheduleTable } from "@/components/schedule/ScheduleTable";
import { LaborNotice, TimesNotice } from "@/components/schedule/Notices";
import { SourceRefs } from "@/components/ui/Sources";
import { BookingLink } from "@/components/ui/BookingLink";
import { games, homeGames, weekendHomeGames, longDate } from "@/data/schedule";
export const metadata = pageMetadata({
  title: "2027 Spring Training Game Dates — Plan a Sloan Park Trip",
  description:
    "Find a 2027 spring training game at Sloan Park, filter home and away dates, compare Arizona start times and download the home-game calendar.",
  path: "/spring-training/2027",
});
export default function Schedule2027Page() {
  return (
    <>
      <PageHero
        eyebrow="Pick a date. Make a getaway."
        title={
          <>
            The 2027 <em>game calendar.</em>
          </>
        }
        crumbs={[
          { href: "/spring-training", label: "Spring training" },
          { href: "/spring-training/2027", label: "2027 dates" },
        ]}
        lede="Find a game that fits your trip, then plan the good days around it. All start times below are Arizona time."
      />
      <section className="guide-wrap pb-12" aria-label="2027 game schedule">
        <dl className="essential-strip schedule-facts">
          <div>
            <dt>Spring opens</dt>
            <dd>{longDate(games[0].date)}</dd>
          </div>
          <div>
            <dt>Home opener</dt>
            <dd>{longDate(homeGames[0].date)}</dd>
          </div>
          <div>
            <dt>At Sloan Park</dt>
            <dd>{homeGames.length} home games</dd>
          </div>
          <div>
            <dt>Weekend trips</dt>
            <dd>{weekendHomeGames.length} weekend home games</dd>
          </div>
        </dl>
        <LaborNotice className="mt-6" />
        <div className="section-heading mt-10">
          <h2>
            Find <em>your game.</em>
          </h2>
          <a
            className="text-link"
            download
            href="/spring-training/2027/cubs-spring-training-2027.ics"
          >
            Download the home-game calendar
          </a>
        </div>
        <ScheduleTable />
        <details className="rule-details">
          <summary>About start times & Arizona’s time zone</summary>
          <div>
            <TimesNotice />
          </div>
        </details>
        <div className="related-band">
          <div>
            <h2>Found your date?</h2>
            <p>
              Check current tickets and fees with the provider. For road games,
              use the home club’s ticket site.
            </p>
          </div>
          <BookingLink id="tickets" className="btn btn-primary">
            Check official tickets
          </BookingLink>
        </div>
        <div className="gate-actions">
          <Link className="text-link" href="/sloan-park#seating">
            Choose your seats
          </Link>
          <Link className="text-link" href="/where-to-stay">
            Find a walkable hotel
          </Link>
          <a rel="noopener noreferrer" target="_blank"
            className="text-link"
            href="https://www.mlb.com/cubs/schedule/spring-training"
          >
            Confirm the official schedule
          </a>
        </div>
        <SourceRefs
          ids={["statsapi-2027", "mlb-2027-spring-release", "cubs-tickets"]}
          className="mt-6"
        />
      </section>
    </>
  );
}
