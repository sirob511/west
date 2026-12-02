import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { GameDayTabs } from "@/components/ballpark/GameDayTabs";
import { SeatFinder } from "@/components/ballpark/SeatFinder";
import { HomeOpener } from "@/components/guide/HomeOpener";
import { ExperienceCards } from "@/components/guide/ExperienceCards";
import { BookingLink } from "@/components/ui/BookingLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SourceRefs } from "@/components/ui/Sources";
import { JsonLd } from "@/components/ui/JsonLd";
import { gates, policies, POLICY_SEASON, seatingAreas } from "@/data/sloan-park";

export const metadata = pageMetadata({
  title: "Sloan Park: Seats, Shade, Gates & Bag Rules",
  description:
    "Sloan Park seating and shade, gate locations, bag rules, and what to bring to a Cubs spring training game in Mesa.",
  path: "/sloan-park",
});

export default function SloanParkPage() {
  return (
    <div className="game-guide">
      <JsonLd data={{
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
        geo: { "@type": "GeoCoordinates", latitude: 33.43139, longitude: -111.88164 },
      }} />
      <header className="guide-wrap guide-opening compact-game-header">
        <h1>Game day at Sloan Park</h1>
        <BookingLink id="tickets" className="text-link">Official tickets</BookingLink>
      </header>
      <div className="guide-wrap">
        <HomeOpener />
        <GameDayTabs tabs={[
          {
            id: "seating",
            label: "Seats & shade",
            content: <>
              <SeatFinder />
              <section className="more-seats" aria-label="Other seating options">
                  {[2, 4, 5].map((index) => (
                    <div key={seatingAreas[index].name}>
                      <h3>{seatingAreas[index].name}</h3>
                      <p>{seatingAreas[index].feel}</p>
                      <p>{seatingAreas[index].shade}</p>
                    </div>
                  ))}
              </section>
            </>,
          },
          {
            id: "rules",
            label: "What to bring",
            content: <>
              <div className="game-panel-grid guide-answers">
                <article className="guide-answer">
                  <h3>Tickets & payment</h3>
                  <p>Load mobile tickets in the MLB Ballpark app. Bring a card or mobile wallet; the park is cashless. No re-entry.</p>
                </article>
                <article className="guide-answer">
                  <h3>Bags: 16 × 16 × 8 inches or smaller</h3>
                  <p>Clear bags aren’t required. Medical and diaper bags are exempt from the size limit. No hard coolers. Bags are inspected; there is no bag check.</p>
                </article>
                <article className="guide-answer">
                  <h3>Water & food</h3>
                  <p>Factory-sealed plastic water bottles, empty refillable bottles and a personal amount of food are allowed. No glass, cans or alcohol. Refill stations are by the restrooms.</p>
                </article>
                <article className="guide-answer">
                  <h3>Sun protection</h3>
                  <p>Bring a hat, sunglasses and lotion sunscreen. Aerosols are not allowed.</p>
                </article>
                <article className="guide-answer">
                  <h3>Lawn blankets & strollers</h3>
                  <p>Blankets and towels are allowed; chairs are not. Strollers must collapse under a seat or lie flat on the grass.</p>
                </article>
                <article className="guide-answer">
                  <h3>Umbrellas</h3>
                  <p>Small collapsible umbrellas are allowed: no metal tips, and no longer than 10 inches when folded.</p>
                </article>
              </div>
              <p className="fine-print">{POLICY_SEASON} policies · <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide">Current official rules</ExternalLink></p>
            </>,
          },
          {
            id: "layout",
            label: "Arriving",
            content: <>
              <dl className="game-arrival-facts" id="at-a-glance">
                <div><dt>Address</dt><dd>2330 W. Rio Salado Pkwy.</dd></div>
                <div><dt>Gates</dt><dd>Open 90 minutes before first pitch</dd></div>
                <div><dt>Entry & payment</dt><dd>Mobile tickets · Cashless</dd></div>
              </dl>
              <div className="gate-grid">
                {gates.map((gate) => (
                  <article className="gate-card" key={gate.name}>
                    <span>{gate.side} side</span>
                    <h3>{gate.name}</h3>
                    <p>{gate.note}</p>
                  </article>
                ))}
              </div>
              <article className="guide-answer">
                <h3>Parking</h3>
                <div>{policies.filter((policy) => policy.topic === "Parking").map((policy) => <div key={policy.topic}><p>{policy.tip}</p><p>{policy.rule}</p></div>)}</div>
              </article>
              <nav className="related-reading" aria-label="Arrival information">
                <ExternalLink href="https://www.google.com/maps/dir/?api=1&destination=Sloan+Park+Mesa+Arizona">Directions</ExternalLink>
                <Link href="/do-you-need-a-car">Do you need a rental car?</Link>
                <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide/accessibility">Accessibility</ExternalLink>
              </nav>
              <p className="fine-print">{POLICY_SEASON} gate, parking and shuttle guidance · Confirm current services before traveling.</p>
              <SourceRefs ids={["cubs-guide-2026", "cubs-transportation-2026", "bcb-2026-visitor"]} />
            </>,
          },
          {
            id: "beyond-game",
            label: "Before & after",
            content: <>
              <div className="game-before-after">
                <ExperienceCards ids={["practice", "autographs", "food"]} />
              </div>
              <p className="related-reading"><Link href="/beyond-baseball">Riverview Park</Link></p>
              <article className="guide-answer">
                <h3>Where is the replica marquee?</h3>
                <p>Inside First Base Gate, when access allows. <ExternalLink href="https://www.abc15.com/news/news-photo-gallery/take-a-tour-of-sloan-park-the-spring-training-home-of-the-chicago-cubs">Ballpark photo tour</ExternalLink></p>
              </article>
            </>,
          },
          {
            id: "faq",
            label: "Quick answers",
            content: <div className="guide-answers">
              {[
                ["Is the lawn a good choice for families?", "Bring a blanket and arrive early for a spot. Expect full sun; chairs are not permitted."],
                ["Can I leave and come back?", "The 2026 guide does not allow re-entry. Bring what you need before entering."],
                ["What about accessibility?", "Contact the club before booking for specific seating or mobility needs. Fan Services is just inside First Base Gate."],
                ["Can I visit the practice fields?", "Public access and workouts vary. Check the club’s current practice schedule before going."],
              ].map(([question, answer]) => (
                <article className="guide-answer" key={question}><h3>{question}</h3><p>{answer}</p></article>
              ))}
              <SourceRefs ids={["cubs-guide-2026"]} />
            </div>,
          },
        ]} />
      </div>
    </div>
  );
}
