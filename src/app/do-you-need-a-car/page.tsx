import Link from "next/link";
import { HotelShortlist } from "@/components/guide/HotelShortlist";
import { SaveExperience } from "@/components/planner/SaveExperience";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SourceRefs } from "@/components/ui/Sources";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/meta";
export const metadata = pageMetadata({
  title:
    "Do You Need a Rental Car for Cubs Spring Training? No—Stay Near Sloan Park",
  description:
    "No rental car needed for a Sloan Park-centered trip: stay at Courtyard or Sheraton, walk to baseball, and take a roughly 15-minute rideshare from Phoenix Sky Harbor without traffic.",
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
          <span>No.</span> Stay close.
          <br />
          <em>Walk to baseball.</em>
        </h1>
        <p>
          For a trip centered on Sloan Park, skip the rental car. Stay at one of
          these two Wrigleyville West hotels and walk to the game, practice
          fields and nearby park.
        </p>
        <SaveExperience id="transport" />
      </header>
      <section
        className="guide-wrap no-car-hotels"
        aria-labelledby="no-car-stay"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Here’s how it works</p>
            <h2 id="no-car-stay">Stay at either of these hotels.</h2>
          </div>
          <Link href="/where-to-stay" className="text-link">
            Compare the two →
          </Link>
        </div>
        <HotelShortlist />
      </section>
      <section className="airport-band">
        <div className="guide-wrap airport-inner">
          <div className="airport-number">
            ≈ 15 <span>minutes</span>
          </div>
          <div>
            <p className="eyebrow">Fly into Phoenix Sky Harbor · PHX</p>
            <h2>One rideshare. Then you’re here.</h2>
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
          <p className="eyebrow">Your walkable weekend</p>
          <h2>Keep the good stuff close.</h2>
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
          <h2>When a car earns its keep.</h2>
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
          ]}
        />
        <Link href="/my-trip" className="btn btn-primary">
          Build my car-free trip →
        </Link>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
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
