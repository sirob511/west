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
        <Link href="/plan-your-visit" className="breadcrumbs">
          Plan your visit / Getting around
        </Link>
        <p className="eyebrow">
          Do we need a rental car for Cubs spring training?
        </p>
        <h1>
          No rental car needed for a Sloan Park trip.
        </h1>
        <p>
          For a trip centered on Sloan Park, skip the rental car. Stay at one of
          these two Wrigleyville West hotels and walk to the game, practice
          fields and nearby park.
        </p>
      </header>
      <section
        className="guide-wrap no-car-hotels"
        aria-labelledby="no-car-stay"
      >
        <div className="section-heading">
          <div>
            <h2 id="no-car-stay">Two hotels within walking distance.</h2>
          </div>
          <Link href="/where-to-stay" className="text-link">
            Compare the two →
          </Link>
        </div>
        <HotelShortlist />
      </section>
      <section className="guide-wrap parking-cost" aria-labelledby="parking-budget">
        <h2 id="parking-budget">Renting a car? Budget $12–$20 for game-day parking.</h2>
        <p><strong>Per car, per game day at Sloan Park.</strong> Based on 2026 rates; 2027 prices are not confirmed. Add it to your rental and fuel costs. <ExternalLink href="https://www.bleedcubbieblue.com/chicago-cubs-spring-training/201926/2026-arizona-spring-training-visitors-guide" className="text-link">2026 parking source</ExternalLink>.</p>
        <p><strong>Hotel parking:</strong> both <ExternalLink href="https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/overview/" className="text-link">Courtyard</ExternalLink> and <ExternalLink href="https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/overview/" className="text-link">Sheraton</ExternalLink> currently list free on-site parking for registered hotel guests. Stay there and walk to avoid the ballpark parking charge. Confirm the terms for your room and dates.</p>
        <p className="fine-print">Parking information checked December 2, 2026.</p>
      </section>
      <section className="airport-band">
        <div className="guide-wrap airport-inner">
          <div className="airport-number">
            ≈ 15 <span>minutes</span>
          </div>
          <div>
            <p className="eyebrow">Fly into Phoenix Sky Harbor · PHX</p>
            <h2>Take a rideshare from the airport.</h2>
            <p>
              About 15 minutes by Uber, Lyft or taxi from PHX to the Sloan Park
              area <strong>without traffic</strong>. Allow extra time for
              baggage, pickup and game-day congestion.
            </p>
            <ExternalLink
              href="https://www.skyharbor.com/ground-transportation/ride-share/"
              className="text-link"
            >
              Airport rideshare pickup instructions ↗
            </ExternalLink>
          </div>
        </div>
      </section>
      <section className="guide-wrap guide-section answer-details">
        <div>
          <h2>How to visit without a car</h2>
          <ol className="practical-steps">
            <li>
              <strong>Book your base and game.</strong>
              <p>
                Match hotel dates to the published schedule. Check the room’s
                cancellation terms before paying.
              </p>
            </li>
            <li>
              <strong>Arrange the airport ride.</strong>
              <p>
                Use your hotel’s address for drop-off. Request pickup after
                collecting your bags. Arrange suitable child seats in advance if
                needed.
              </p>
            </li>
            <li>
              <strong>Walk locally; ride for longer outings.</strong>
              <p>
                Practice fields sit west of Sloan Park; Riverview Park is east.
                Mesa Riverview gives you more dining options, about a 20-minute
                walk from the ballpark.
              </p>
            </li>
          </ol>
          <Link href="/neighborhood" className="text-link">
            See the neighborhood map →
          </Link>
        </div>
        <aside className="decision-note">
          <h2>When a rental car helps</h2>
          <p>
            If you’re visiting several Cactus League parks, taking day trips, or
            need door-to-door flexibility, compare a rental against repeated
            rides.
          </p>
          <Link href="/spring-training#cactus-league" className="text-link">
            Other ballparks & drive times →
          </Link>
          <h3>Flying to Gateway?</h3>
          <p>
            Phoenix–Mesa Gateway (AZA) is a different airport: roughly 35
            minutes driving without traffic. Factor the longer transfer into the
            fare you choose.
          </p>
          <h3>Dogs, strollers & mobility needs</h3>
          <p>
            Confirm the ride vehicle and assistance you need. Our walking
            estimates don’t assess curb cuts, heat or individual walking
            comfort.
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
