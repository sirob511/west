import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { GameDayTabs } from "@/components/ballpark/GameDayTabs";
import { SeatFinder } from "@/components/ballpark/SeatFinder";
import { HomeOpener } from "@/components/guide/HomeOpener";
import { ExperienceCards } from "@/components/guide/ExperienceCards";
import { PackingList } from "@/components/guide/PackingList";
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
              <details className="rule-details">
                <summary>Outfield seats, rooftop & groups</summary>
                <div className="more-seats">
                  {[2, 4, 5].map((index) => (
                    <div key={seatingAreas[index].name}>
                      <h3>{seatingAreas[index].name}</h3>
                      <p>{seatingAreas[index].feel}</p>
                      <p>{seatingAreas[index].shade}</p>
                    </div>
                  ))}
                </div>
              </details>
            </>,
          },
          {
            id: "rules",
            label: "What to bring",
            content: <>
              <div className="game-panel-grid">
                <div>
                  <PackingList />
                  <p className="fine-print">No chairs, hard coolers, glass, cans or aerosols.</p>
                </div>
                <div>
                  {policies.filter((policy) => !["Parking", "Gates"].includes(policy.topic)).map((policy) => (
                    <details className="rule-details" key={policy.topic}>
                      <summary>{policy.topic}</summary>
                      <div><p>{policy.rule}</p>{policy.tip && <p>{policy.tip}</p>}</div>
                    </details>
                  ))}
                </div>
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
              <details className="rule-details">
                <summary>Parking</summary>
                <div>{policies.filter((policy) => policy.topic === "Parking").map((policy) => <div key={policy.topic}><p>{policy.rule}</p><p>{policy.tip}</p></div>)}</div>
              </details>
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
              <details className="rule-details">
                <summary>Where is the replica marquee?</summary>
                <div>Inside First Base Gate, when access allows. <ExternalLink href="https://www.abc15.com/news/news-photo-gallery/take-a-tour-of-sloan-park-the-spring-training-home-of-the-chicago-cubs">Ballpark photo tour</ExternalLink></div>
              </details>
            </>,
          },
          {
            id: "faq",
            label: "Quick answers",
            content: <>
              {[
                ["Is the lawn a good choice for families?", "Bring a blanket and arrive early for a spot. Expect full sun; chairs are not permitted."],
                ["Can I leave and come back?", "The 2026 guide does not allow re-entry. Bring what you need before entering."],
                ["What about accessibility?", "Contact the club before booking for specific seating or mobility needs. Fan Services is just inside First Base Gate."],
                ["Can I visit the practice fields?", "Public access and workouts vary. Check the club’s current practice schedule before going."],
              ].map(([question, answer]) => (
                <details className="rule-details" key={question}><summary>{question}</summary><div>{answer}</div></details>
              ))}
              <SourceRefs ids={["cubs-guide-2026"]} />
            </>,
          },
        ]} />
      </div>
    </div>
  );
}
