import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/ui/PageHero";
import { GuideArt } from "@/components/illustrations/GuideArt";
import { TripPlanner } from "@/components/guide/TripPlanner";
import { PackingList } from "@/components/guide/PackingList";
import { BookingLink, BookingDisclosure } from "@/components/ui/BookingLink";
import { SourceRefs } from "@/components/ui/Sources";
import { driving, placeById } from "@/lib/places";
export const metadata = pageMetadata({
  title: "Plan a Wrigleyville West Getaway — Hotels, Food & Getting Around",
  description:
    "Build a better Mesa trip: compare walkable hotels near Sloan Park, plan a day, find food, and sort out airports, parking and family stops.",
  path: "/plan-your-visit",
});
const hotels = [
  {
    id: "courtyard" as const,
    name: "Courtyard Mesa",
    tag: "For the easy walk",
    body: "A modern home base directly across from Sloan Park.",
    features: [
      "Outdoor pool",
      "The Bistro restaurant & bar",
      "Rooms and suites",
    ],
    tradeoff:
      "Choose it for proximity. Check room type, parking fees and breakfast terms.",
  },
  {
    id: "sheraton" as const,
    name: "Sheraton Mesa",
    tag: "For a relaxed base",
    body: "Between the ballpark and Riverview Park, with on-site dining.",
    features: [
      "Steps from the neighborhood",
      "Stats sports bar & grill",
      "Easy access to the park",
    ],
    tradeoff:
      "A convenient base for ballgames and park time. Compare the full nightly total.",
  },
  {
    id: "hyatt" as const,
    name: "Hyatt Place Phoenix/Mesa",
    tag: "For a wider search",
    body: "On the far side of Mesa Riverview, near the shopping district.",
    features: [
      "About 30 minutes on foot",
      "Near Mesa Riverview",
      "A longer walk to the game",
    ],
    tradeoff:
      "Compare the rate with closer hotels, and factor in transport and afternoon heat.",
  },
];
export default function PlanPage() {
  return (
    <>
      <div className="guide-wrap trip-opening">
        <PageHero
          eyebrow="A good trip starts here"
          title={
            <>
              Make a weekend <em>of it.</em>
            </>
          }
          crumbs={[{ href: "/plan-your-visit", label: "Plan your trip" }]}
          lede="Start with a game date. Choose a home base, decide whether you need a car, then leave room for practice, park time and a good meal."
        />
        <GuideArt scene="stay" eager />
      </div>
      <nav className="guide-wrap guide-jumps" aria-label="On this page">
        <a href="#car-free">Car or no car?</a>
        <a href="#stay">Where to stay</a>
        <a href="#your-day">Your day</a>
        <a href="#getting-here">Getting here</a>
        <a href="#eat">Food & drink</a>
        <a href="#families">With kids</a>
        <a href="#sun">What to pack</a>
      </nav>
      <section id="car-free" className="pale-section">
        <div className="guide-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The first big decision</p>
              <h2>
                Do you need <em>a rental car?</em>
              </h2>
            </div>
            <p>
              It depends on the trip around the game. Choose your base and your
              transport together.
            </p>
          </div>
          <div className="travel-options">
            <article>
              <p className="eyebrow">Mostly Sloan Park</p>
              <h3>A car-light weekend works.</h3>
              <p>
                Stay at Courtyard or Sheraton and walk to the ballpark, practice
                fields and Riverview Park. Budget for airport transfers and
                rides to meals farther away.
              </p>
              <a href="#stay" className="text-link">
                Compare the walkable hotels
              </a>
            </article>
            <article>
              <p className="eyebrow">Several parks & day trips</p>
              <h3>A rental can make life easier.</h3>
              <p>
                Other Cactus League parks are spread across the Valley. Compare
                the full rental cost—including hotel and ballpark parking—with
                the rides you expect to take.
              </p>
              <Link href="/spring-training#cactus-league" className="text-link">
                See the other ballparks & drive times
              </Link>
            </article>
            <article>
              <p className="eyebrow">Traveling with young kids</p>
              <h3>Plan for the trips in between.</h3>
              <p>
                Think through child seats, strollers and midday breaks. A nearby
                room reduces driving; a car gives you flexibility for meals and
                outings. Work out child-seat arrangements before booking rides.
              </p>
              <a href="#families" className="text-link">
                Make room for family time
              </a>
            </article>
          </div>
          <details className="rule-details transport-detail">
            <summary>What about transit, shuttles and rideshare?</summary>
            <div className="editorial-copy">
              <p>
                Light rail does not reach Sloan Park. The club’s 2026 guidance
                suggested rail to Sycamore/Main St, then bus Route 96, with a
                walk of up to about a mile still to go.
              </p>
              <p>
                Free game-day shuttles ran from Mesa Riverview and Tempe
                Marketplace in 2026. Confirm the new season’s service before
                relying on it. The 2026 rideshare pickup was across Sheffield
                Avenue from the Right Field Gate; follow current signs and your
                app.
              </p>
              <a
                href="https://www.mlb.com/cubs/sloan-park/transportation"
                className="text-link"
              >
                Check current transportation guidance
              </a>
            </div>
          </details>
          <SourceRefs
            ids={["cubs-transportation-2026", "osm", "osrm"]}
            className="mt-6"
          />
        </div>
      </section>
      <section id="stay" className="guide-wrap guide-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Find your home base</p>
            <h2>
              Stay for the game.
              <br />
              <em>Choose for the whole trip.</em>
            </h2>
          </div>
          <p>
            The two Wrigleyville West hotels are about a five-minute walk from
            Sloan Park. Farther away, consider the journey as well as the room.
          </p>
        </div>
        <div className="hotels-grid">
          {hotels.map((h) => (
            <article className="hotel-card" key={h.id}>
              <span>{h.tag}</span>
              <h3>{h.name}</h3>
              <p>{h.body}</p>
              <ul>
                {h.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="hotel-tradeoff">{h.tradeoff}</p>
              <BookingLink id={h.id} className="btn btn-primary">
                Check rooms & dates
              </BookingLink>
            </article>
          ))}
        </div>
        <BookingDisclosure ids={["courtyard", "sheraton", "hyatt"]} />
        <p className="fine-print">
          Book with the provider. Rates, availability and cancellation terms
          vary by date. Walking times are routing estimates, not timed walks.
          Illustrations evoke the destination; they do not depict individual
          hotel amenities.
        </p>
        <SourceRefs
          ids={[
            "travelweekly-courtyard",
            "marriott-sheraton-dining",
            "hyatt-place-faq",
            "osm",
          ]}
        />
      </section>
      <section id="your-day" className="day-section">
        <div className="guide-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Make it your own</p>
              <h2>
                A day with <em>room to breathe.</em>
              </h2>
            </div>
            <Link href="/spring-training/2027" className="text-link">
              Choose your game date
            </Link>
          </div>
          <TripPlanner />
        </div>
      </section>
      <section id="getting-here" className="guide-wrap guide-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Getting to Mesa</p>
            <h2>
              Land. Settle in. <em>You’re here.</em>
            </h2>
          </div>
        </div>
        <div className="travel-options">
          <article>
            <h3>Fly into Sky Harbor</h3>
            <p>
              <strong>
                About {driving.phx.minutes} minutes · {driving.phx.miles} miles
              </strong>{" "}
              by car from Phoenix Sky Harbor to Sloan Park, without traffic. A
              taxi or rideshare is a straightforward start.
            </p>
            <a
              className="text-link"
              href="https://www.skyharbor.com/ground-transportation/"
            >
              Airport transport options
            </a>
          </article>
          <article>
            <h3>Or Phoenix–Mesa Gateway</h3>
            <p>
              <strong>
                About {driving.aza.minutes} minutes · {driving.aza.miles} miles
              </strong>{" "}
              without traffic. Compare flight savings against the longer
              transfer to the neighborhood.
            </p>
            <a className="text-link" href="https://www.gatewayairport.com/">
              Gateway airport information
            </a>
          </article>
          <article>
            <h3>Driving to the game</h3>
            <p>
              Parking is paid and cashless. Under the 2026 guidance, lots open
              four hours before play. Leave extra time for game-day traffic.
            </p>
            <a
              className="text-link"
              href="https://www.mlb.com/cubs/sloan-park/transportation"
            >
              Official parking & directions
            </a>
          </article>
        </div>
        <SourceRefs
          ids={["osrm", "cubs-transportation-2026"]}
          className="mt-6"
        />
      </section>
      <section id="eat" className="guide-wrap guide-section place-feature">
        <div className="place-feature-art">
          <GuideArt scene="food" />
          <p className="art-caption">
            An illustrated Arizona patio · not a specific restaurant
          </p>
        </div>
        <div>
          <p className="eyebrow">Make time for a meal</p>
          <h2>
            A bite before.
            <br />
            <em>A drink after.</em>
          </h2>
          <p>
            Think of this as a ballpark neighborhood, with a few easy places to
            gather.
          </p>
          <div className="editorial-copy">
            <h3>Keep it close</h3>
            <p>
              The Courtyard’s Bistro and the Sheraton’s Stats bar and grill are
              nearby options. Check opening hours, menus and availability with
              the hotel.
            </p>
            <h3>Give yourself more choice</h3>
            <p>
              Mesa Riverview is about a{" "}
              {placeById["mesa-riverview"].walk?.minutes}-minute walk east. For
              a broader evening out, explore downtown Mesa or Tempe by car or
              rideshare.
            </p>
          </div>
          <a
            className="text-link"
            href="https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/dining/"
          >
            Explore Sheraton dining
          </a>
        </div>
      </section>
      <section id="families" className="pale-section">
        <div className="guide-wrap two-column">
          <div>
            <p className="eyebrow">For the whole traveling team</p>
            <h2 className="editorial-heading">
              Little legs.
              <br />
              <em>Big adventures.</em>
            </h2>
            <div className="editorial-copy">
              <p>
                Make Riverview Park part of your day: a lake, a shaded
                playground, and a splash pad with seasonal hours. Check the
                city’s page for closures before heading out.
              </p>
              <p>
                At the ballpark, plan around comfort. A blanket on the lawn
                gives you space, but shade is limited. Check stroller rules and
                allow time for breaks.
              </p>
            </div>
            <a
              className="text-link mt-5"
              href="https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Riverview-Park"
            >
              Riverview Park hours & facilities
            </a>
          </div>
          <GuideArt scene="park" />
        </div>
      </section>
      <section id="sun" className="guide-wrap guide-section two-column">
        <div>
          <p className="eyebrow">A little desert know-how</p>
          <h2 className="editorial-heading">
            Bring the essentials.
            <br />
            <em>Leave the heavy bag.</em>
          </h2>
          <div className="editorial-copy">
            <p>
              A day game means time outdoors, even when the air feels mild.
              Think water, a hat, sunglasses and lotion sunscreen. Aerosol cans
              are not allowed in the ballpark.
            </p>
            <p>
              Load tickets before leaving the hotel. Bring a card or mobile
              wallet: parking, food and shopping inside are cashless.
            </p>
          </div>
          <Link className="text-link mt-5" href="/sloan-park#rules">
            Read the ballpark entry rules
          </Link>
        </div>
        <PackingList />
      </section>
      <section id="accessibility" className="guide-wrap pb-12">
        <details className="rule-details">
          <summary>Planning for accessibility & mobility</summary>
          <div>
            <p>
              Contact the club before booking for specific seating or mobility
              needs. The 2026 guide listed accessible parking in the Blue and
              Yellow Lots and golf-cart shuttles from several lots. Fan Services
              is inside the First Base Gate.
            </p>
            <a
              className="text-link mt-3"
              href="https://www.mlb.com/cubs/sloan-park/guide/accessibility"
            >
              Official accessibility guide
            </a>
          </div>
        </details>
        <SourceRefs
          ids={[
            "cubs-guide-2026",
            "mesa-riverview-park",
            "cubs-transportation-2026",
          ]}
          className="mt-4"
        />
      </section>
    </>
  );
}
