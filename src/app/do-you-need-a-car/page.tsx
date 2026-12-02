import Link from "next/link";
import { HotelShortlist } from "@/components/guide/HotelShortlist";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SourceRefs } from "@/components/ui/Sources";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/meta";
export const metadata = pageMetadata({
  title:
    "Do You Need a Rental Car for Cubs Spring Training?",
  description:
    "Stay near Sloan Park and walk to Cubs baseball. Compare airport rides, when a rental helps, and a $12–$20 game-day parking budget based on 2026 prices.",
  path: "/do-you-need-a-car",
});
export default function CarPage() {
  return (
    <>
      <header className="guide-wrap answer-hero car-answer">
        <h1>
          No rental car needed for a Sloan Park trip.
        </h1>
        <p>
          Stay beside the ballpark and walk to games and practice.
        </p>
      </header>
      <section
        className="guide-wrap no-car-hotels"
        aria-labelledby="no-car-stay"
      >
        <div className="section-heading">
          <div>
            <h2 id="no-car-stay">Hotels beside Sloan Park</h2>
          </div>
          <Link href="/where-to-stay" className="text-link">
            Compare the two →
          </Link>
        </div>
        <HotelShortlist />
      </section>
      <section className="guide-wrap car-airport-transfer" aria-labelledby="airport-transfer-title">
        <div>
          <h2 id="airport-transfer-title">Phoenix Sky Harbor → Sloan Park</h2>
          <p>
            <strong>About 15 minutes by rideshare or taxi from PHX, without traffic.</strong>{" "}
            Allow extra time for baggage, pickup and game-day congestion.
          </p>
        </div>
        <ExternalLink
          href="https://www.skyharbor.com/ground-transportation/ride-share/"
          className="text-link"
        >
          PHX rideshare pickup ↗
        </ExternalLink>
      </section>
      <section className="guide-wrap parking-cost" aria-labelledby="parking-budget">
        <h2 id="parking-budget">Parking: $12–$20 per car, per game day.</h2>
        <p>Sloan Park’s <ExternalLink href="https://www.bleedcubbieblue.com/chicago-cubs-spring-training/201926/2026-arizona-spring-training-visitors-guide" className="text-link">2026 rates</ExternalLink>; 2027 prices are not confirmed.</p>
        <p><strong>Hotel parking:</strong> <ExternalLink href="https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/overview/" className="text-link">Courtyard</ExternalLink> and <ExternalLink href="https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/overview/" className="text-link">Sheraton</ExternalLink> list free on-site guest parking. Walk from your hotel to avoid the ballpark charge; confirm terms for your dates.</p>
        <p className="fine-print">Parking checked December 2, 2026.</p>
      </section>
      <section className="guide-wrap guide-section answer-details">
        <div>
          <h2>Walking locally</h2>
          <p>
            Practice fields are west of Sloan Park; Riverview Park is east.
            Mesa Riverview’s restaurants are about a 20-minute walk from the ballpark.
          </p>
          <Link href="/neighborhood" className="text-link">
            Neighborhood map →
          </Link>
          <h3>Child seats & mobility</h3>
          <p>
            Arrange child seats and any vehicle assistance before your airport ride.
            Walking estimates don’t account for heat or individual walking comfort.
          </p>
        </div>
        <aside className="decision-note">
          <h2>When a rental car helps</h2>
          <p>
            Consider one for several Cactus League parks, day trips or door-to-door
            access. Compare the rental and parking cost with repeated rides.
          </p>
          <Link href="/spring-training#cactus-league" className="text-link">
            Other ballparks & drive times →
          </Link>
          <h3>Flying to Gateway?</h3>
          <p>
            Phoenix–Mesa Gateway (AZA) is a different airport: roughly 35
            minutes driving without traffic.
          </p>
          <Link href="/spring-training-with-a-dog" className="text-link">
            Traveling with your dog →
          </Link>
        </aside>
      </section>
      <div className="guide-wrap pb-12">
        <SourceRefs
          ids={[
            "osrm",
            "osm",
            "travelweekly-courtyard",
            "marriott-sheraton-dining",
            "bcb-2026-visitor",
            "courtyard-pet-policy",
            "sheraton-pet-policy",
          ]}
        />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How much does parking cost at Sloan Park?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Budget $12–$20 per car per game day based on 2026 visitor guidance. 2027 prices are not confirmed. Courtyard and Sheraton at Wrigleyville West currently list free on-site guest parking, so hotel guests can walk to avoid ballpark parking charges.",
              },
            },
            {
              "@type": "Question",
              name: "Do you need a rental car for Cubs spring training?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No, for a trip centered on Sloan Park: stay at Courtyard Mesa at Wrigleyville West or Sheraton Mesa Hotel at Wrigleyville West, walk locally, and use rideshare for airport transfers. A rental can help for multiple ballparks or wider exploring.",
              },
            },
            {
              "@type": "Question",
              name: "How far is Phoenix Sky Harbor from Sloan Park?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The estimated drive from Phoenix Sky Harbor (PHX) to the Sloan Park area is about 15 minutes without traffic. Add time for baggage, pickup and traffic. Phoenix–Mesa Gateway (AZA) is farther away, about 35 minutes without traffic.",
              },
            },
          ],
        }}
      />
    </>
  );
}
