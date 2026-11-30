import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/ui/PageHero";
import { SaveExperience } from "@/components/planner/SaveExperience";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { SeatFinder } from "@/components/ballpark/SeatFinder";
import { PackingList } from "@/components/guide/PackingList";
import { BookingLink } from "@/components/ui/BookingLink";
import { SourceRefs } from "@/components/ui/Sources";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  gates,
  policies,
  POLICY_SEASON,
  seatingAreas,
} from "@/data/sloan-park";

export const metadata = pageMetadata({
  title: "Sloan Park — Seating, Shade & a Better Game Day",
  description:
    "An independent illustrated guide to a day at Sloan Park in Mesa: choose your seats, pack your bag, find your gate, and enjoy the neighborhood.",
  path: "/sloan-park",
});
export default function SloanParkPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "StadiumOrArena",
          name: "Sloan Park",
          address: {
            "@type": "PostalAddress",
            streetAddress: "2330 W. Rio Salado Pkwy.",
            addressLocality: "Mesa",
            addressRegion: "AZ",
            postalCode: "85201",
            addressCountry: "US",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 33.43139,
            longitude: -111.88164,
          },
        }}
      />
      <div className="guide-wrap ballpark-opening">
        <PageHero
          eyebrow="Your Cubs game day"
          title={
            <>
              Sloan Park.
              <br />
              <em>A day well spent.</em>
            </>
          }
          crumbs={[{ href: "/sloan-park", label: "Sloan Park" }]}
          lede="A seat in the sun, a little shade, and baseball at an easier pace. Here’s how to make the most of a spring afternoon in Mesa."
        >
          <div className="intro-actions">
            <SaveExperience id="game" />
            <a href="#seating" className="btn btn-primary">
              Find your kind of seat
            </a>
            <Link href="/spring-training/2027" className="text-link">
              2027 game dates
            </Link>
          </div>
        </PageHero>
        <PlacePhoto eager />
      </div>
      <div className="guide-wrap ballpark-nav">
        <nav className="guide-jumps" aria-label="On this page">
          <a href="#seating">Seats & shade</a>
          <a href="#rules">What to bring</a>
          <a href="#layout">Arriving & gates</a>
          <a href="#beyond-game">Before & after</a>
          <a href="#faq">Quick answers</a>
        </nav>
        <dl id="at-a-glance" className="essential-strip">
          <div>
            <dt>Find it</dt>
            <dd>2330 W. Rio Salado Pkwy.</dd>
          </div>
          <div>
            <dt>Arrive early</dt>
            <dd>Gates open 90 minutes before play</dd>
          </div>
          <div>
            <dt>Come prepared</dt>
            <dd>Mobile tickets · Cashless</dd>
          </div>
          <div>
            <dt>Make a day of it</dt>
            <dd>Practice fields & a park next door</dd>
          </div>
        </dl>
        <p className="fine-print">
          Visitor policies below follow the {POLICY_SEASON} guide. Check the
          official guide for your travel dates.
        </p>
      </div>
      <section
        id="seating"
        className="guide-wrap guide-section"
        aria-labelledby="seating-h"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">The most important game-day decision</p>
            <h2 id="seating-h">
              Pick your spot. <em>Mind the sun.</em>
            </h2>
          </div>
          <p>
            The best seat depends on your kind of afternoon. Start with what
            matters to you.
          </p>
        </div>
        <SeatFinder />
        <details className="rule-details mt-6">
          <summary>
            More ways to watch: outfield seats, rooftop & groups
          </summary>
          <div className="more-seats">
            {[2, 4, 5].map((i) => (
              <div key={seatingAreas[i].name}>
                <h3>{seatingAreas[i].name}</h3>
                <p>{seatingAreas[i].feel}</p>
                <p>{seatingAreas[i].shade}</p>
              </div>
            ))}
          </div>
        </details>
        <div className="gate-actions">
          <BookingLink id="tickets" className="btn btn-primary">
            Check official tickets
          </BookingLink>
          <Link href="/spring-training/2027" className="text-link">
            Find a game for your trip
          </Link>
        </div>
      </section>
      <section id="rules" className="pale-section" aria-labelledby="rules-h">
        <div className="guide-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A little preparation goes a long way</p>
              <h2 id="rules-h">
                Pack light. <em>Enjoy more.</em>
              </h2>
            </div>
            <a
              rel="noopener noreferrer"
              target="_blank"
              className="text-link"
              href="https://www.mlb.com/cubs/sloan-park/guide"
            >
              Official A–Z guide
            </a>
          </div>
          <div className="two-column">
            <div>
              <PackingList />
              <p className="fine-print">
                Leave chairs, hard coolers, glass, cans and aerosols at home. A
                small bag makes the gate easier.
              </p>
            </div>
            <div>
              {policies
                .filter((p) => !["Parking", "Gates"].includes(p.topic))
                .map((p) => (
                  <details className="rule-details" key={p.topic}>
                    <summary>{p.topic}</summary>
                    <div>
                      <p>{p.rule}</p>
                      {p.tip && <p className="mt-3">{p.tip}</p>}
                    </div>
                  </details>
                ))}
            </div>
          </div>
          <SourceRefs ids={["cubs-guide-2026"]} className="mt-6" />
        </div>
      </section>
      <section
        id="layout"
        className="guide-wrap guide-section"
        aria-labelledby="layout-h"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">A smooth arrival</p>
            <h2 id="layout-h">
              Know your gate. <em>Then relax.</em>
            </h2>
          </div>
          <p>
            All four gates open 90 minutes before first pitch. Choose the one
            that fits your arrival.
          </p>
        </div>
        <div className="gate-grid">
          {gates.map((g) => (
            <article className="gate-card" key={g.name}>
              <span>{g.side} side</span>
              <h3>{g.name}</h3>
              <p>{g.note}</p>
            </article>
          ))}
        </div>
        <div className="gate-actions">
          <a
            rel="noopener noreferrer"
            target="_blank"
            href="https://www.google.com/maps/dir/?api=1&destination=Sloan+Park+Mesa+Arizona"
            className="btn btn-secondary"
          >
            Get directions
          </a>
          <Link href="/plan-your-visit#getting-here" className="text-link">
            Parking & getting here
          </Link>
          <a
            rel="noopener noreferrer"
            target="_blank"
            href="https://www.mlb.com/cubs/sloan-park/guide/accessibility"
            className="text-link"
          >
            Official accessibility information
          </a>
        </div>
        <p className="fine-print">
          Gate and shuttle details: 2026 guidance. Confirm seasonal services
          before traveling.
        </p>
        <SourceRefs ids={["cubs-guide-2026", "cubs-transportation-2026"]} />
      </section>
      <section className="guide-wrap guide-section destination-feature">
        <PlacePhoto place="grandstand" />
        <div>
          <p className="eyebrow">A familiar feeling, a different ballpark</p>
          <h2>
            Chicago’s team.
            <br />
            <em>Your Mesa afternoon.</em>
          </h2>
          <p>
            The grandstand, Cubs signs and scoreboard are part of the actual
            place. This dated photograph shows them in context, so you can
            picture a real ballpark visit.
          </p>
          <p>
            For a family photo, look for the replica marquee inside First Base
            Gate when access allows. Leave time for it as part of your game-day
            visit.
          </p>
          <a
            href="https://www.abc15.com/news/news-photo-gallery/take-a-tour-of-sloan-park-the-spring-training-home-of-the-chicago-cubs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            See the ballpark photo tour ↗
          </a>
        </div>
      </section>
      <section id="beyond-game" className="pale-section">
        <div className="guide-wrap two-column">
          <div>
            <p className="eyebrow">There’s a whole day around first pitch</p>
            <h2 className="editorial-heading">
              A ballgame.
              <br />
              <em>And a little more.</em>
            </h2>
            <div className="editorial-copy">
              <h3>Before: a morning at practice</h3>
              <p>
                The backfields sit west of the stadium. Check that day’s workout
                schedule and public access before making an early start.
              </p>
              <Link href="/watch-practice" className="text-link">
                Practice fields & autograph opportunities
              </Link>
              <h3>After: let the kids set the pace</h3>
              <p>
                Head to Riverview Park for a lake walk or playground time, or
                keep dinner close and wander back to your hotel.
              </p>
              <Link href="/beyond-baseball" className="text-link">
                Plan the rest of your day
              </Link>
            </div>
          </div>
          <PlacePhoto />
        </div>
      </section>
      <section id="faq" className="guide-wrap guide-section">
        <div className="section-heading">
          <h2>
            A few things <em>worth knowing.</em>
          </h2>
        </div>
        {[
          [
            "Is the lawn a good choice for families?",
            "It can be a relaxed way to watch. Bring a blanket, arrive early for a spot, and plan for full sun. Chairs are not permitted.",
          ],
          [
            "Can I leave and come back?",
            "The 2026 guide does not allow re-entry. Bring what you need before entering.",
          ],
          [
            "What about accessibility?",
            "Contact the club before booking for specific seating or mobility needs. Fan Services is just inside the First Base Gate.",
          ],
          [
            "Can I visit the practice fields?",
            "Public access and workouts vary. Check the daily schedule, then see our spring-training guide for where to watch.",
          ],
        ].map(([q, a]) => (
          <details className="rule-details" key={q}>
            <summary>{q}</summary>
            <div>{a}</div>
          </details>
        ))}
        <SourceRefs
          ids={["cubs-guide-2026", "cubs-dedication-2014"]}
          className="mt-5"
        />
        <div className="related-band">
          <div>
            <h2>The game is only part of the trip.</h2>
            <p>
              Find a walkable hotel, a meal, and a plan for the time between
              innings.
            </p>
          </div>
          <Link href="/plan-your-visit" className="btn btn-primary">
            Plan the rest of your stay
          </Link>
        </div>
      </section>
    </>
  );
}
