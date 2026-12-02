import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { GameDayTabs } from "@/components/ballpark/GameDayTabs";
import { SloanParkPlan } from "@/components/ballpark/SloanParkPlan";
import { BookingLink } from "@/components/ui/BookingLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { POLICY_SEASON } from "@/data/sloan-park";

export const metadata = pageMetadata({
  title: "Sloan Park: Map, Seats, Shade & Visitor Guide",
  description: "Find your seats, entrance and useful facilities on an illustrated Sloan Park map. Practical advice on shade, parking and what to bring to Cubs spring training.",
  path: "/sloan-park",
});

export default function SloanParkPage() {
  return (
    <div className="game-guide park-guide">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "StadiumOrArena", name: "Sloan Park",
        address: { "@type": "PostalAddress", streetAddress: "2330 W. Rio Salado Pkwy.", addressLocality: "Mesa", addressRegion: "AZ", postalCode: "85201", addressCountry: "US" },
        geo: { "@type": "GeoCoordinates", latitude: 33.43139, longitude: -111.88164 },
      }} />
      <header className="guide-wrap guide-opening compact-game-header">
        <h1>Sloan Park</h1>
        <nav className="park-header-links" aria-label="Sloan Park tickets and dates">
          <BookingLink id="tickets" className="text-link">Official tickets</BookingLink>
          <Link href="/spring-training/2027">2027 dates</Link>
        </nav>
      </header>
      <div className="guide-wrap">
        <GameDayTabs tabs={[
          {
            id: "seating", label: "Seats & shade", detail: "Sections, lawn & rooftop",
            content: <>
              <header className="park-answer">
                <h2>Start with Infield Reserved for shade.</h2>
                <p>Choose Infield Box to be close to the action, or the lawn for a blanket on the grass. Shade changes with your seat, date and start time.</p>
              </header>
              <SloanParkPlan view="seating" />
              <div className="park-support">
                <p><strong>Farther down the lines:</strong> Outfield Reserved offers fixed seats; many gain shade later in the game. Group party decks are booked through the club.</p>
                <ExternalLink className="text-link" href="https://map.3ddigitalvenue.com/chicago-cubs-sloanpark">Check your section on the official seat map</ExternalLink>
              </div>
            </>,
          },
          {
            id: "layout", label: "Arriving", detail: "Gates, parking & rides",
            content: <>
              <header className="park-answer">
                <h2>Be at the gate 90 minutes before first pitch.</h2>
                <p>That’s when gates open. It gives you time to find your seat, get food or claim a spot on the lawn.</p>
              </header>
              <dl className="park-essentials" id="at-a-glance">
                <div><dt>Driving</dt><dd>$12–$20 parking <small>per car · {POLICY_SEASON} rates</small></dd></div>
                <div><dt>Staying next door</dt><dd>About a 5-minute walk <small>Courtyard or Sheraton</small></dd></div>
              </dl>
              <SloanParkPlan view="layout" />
              <div className="park-support">
                <p><strong>2330 W. Rio Salado Parkway, Mesa.</strong> Parking lots open four hours before the game. Pay by card or mobile wallet. Accessible parking is in the Blue and Yellow Lots, with golf-cart shuttles to the gates.</p>
                <nav className="park-links" aria-label="Arrival information">
                  <ExternalLink href="https://www.google.com/maps/dir/?api=1&destination=Sloan+Park+Mesa+Arizona">Directions</ExternalLink>
                  <ExternalLink href="https://www.mlb.com/cubs/sloan-park/transportation">Parking & shuttle map</ExternalLink>
                  <Link href="/do-you-need-a-car">Do I need a rental car?</Link>
                </nav>
              </div>
            </>,
          },
          {
            id: "rules", label: "What to bring", detail: "Bags, water & tickets",
            content: <>
              <header className="park-answer">
                <h2>A small bag, water and sun protection.</h2>
                <p>Load your mobile ticket before leaving. Bring a card or mobile wallet: the park is cashless, and there’s no re-entry.</p>
              </header>
              <ul className="park-packing">
                <li><strong>Bag: up to 16 × 16 × 8 inches.</strong> Clear bags aren’t required. Medical and diaper bags are exempt; no hard coolers or bag storage.</li>
                <li><strong>Water and a personal amount of food are allowed.</strong> Bring sealed plastic water bottles or an empty refillable bottle. No glass, cans or alcohol.</li>
                <li><strong>Hat, sunglasses and lotion sunscreen.</strong> No aerosols. For the lawn, bring a blanket, not a chair.</li>
              </ul>
              <SloanParkPlan view="rules" />
              <div className="park-support">
                <p><strong>Water and restrooms:</strong> Drinking fountains are outside restrooms; bottle-filling stations are available around the park.</p>
                <p><strong>Strollers and umbrellas:</strong> Strollers must fold under a seat or lie flat on the grass. Small collapsible umbrellas are allowed, up to 10 inches folded and without metal tips.</p>
              </div>
            </>,
          },
          {
            id: "beyond-game", label: "Before & after", detail: "Practice, shopping & a meal",
            content: <>
              <header className="park-answer">
                <h2>Practice before the game. A meal afterward.</h2>
                <p>The practice fields are west of the park; Courtyard and Sheraton are just east. Leave your shop visit until you’re inside the ballpark.</p>
              </header>
              <SloanParkPlan view="beyond-game" />
              <div className="park-support">
                <p><strong>Trying for an autograph?</strong> Allow time before the game near Field 1 or the Home Plate Gate area. <Link href="/autographs">Autographs</Link></p>
                <p><strong>More time to explore?</strong> Riverview Park’s lake and playground are east of the hotels. <Link href="/beyond-baseball">Beyond baseball</Link></p>
              </div>
            </>,
          },
        ]} />
        <section className="park-faq" id="faq" aria-labelledby="park-faq-title">
          <h2 id="park-faq-title">A few more questions</h2>
          <article><h3>Can I leave and come back?</h3><p>No. Once you leave, you can’t re-enter. Do your outside errands before scanning your ticket.</p></article>
          <article><h3>Is the lawn a good choice with kids?</h3><p>It can be, if you’re comfortable sitting on the ground in full sun. Bring a blanket and arrive when gates open for a spot. Choose shaded reserved seats if sun exposure is a concern.</p></article>
          <article><h3>What if I need accessible seating or help getting in?</h3><p>Contact the club before booking to discuss your seating and mobility needs. Fan Services is inside First Base Gate. <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide/accessibility">Accessibility information</ExternalLink></p></article>
          <article><h3>Can I bring my dog?</h3><p>Pets can’t enter Sloan Park; qualifying service animals are permitted. Arrange care during the game. <Link href="/spring-training-with-a-dog">Visiting with your dog</Link></p></article>
          <article><h3>Where is the replica marquee?</h3><p>Inside First Base Gate. Stop for a photo after you enter.</p></article>
        </section>
        <p className="park-sources">Visitor guidance: {POLICY_SEASON} season. <ExternalLink compact href="https://www.mlb.com/cubs/sloan-park/guide">Official park guide</ExternalLink>{" · "}<ExternalLink compact href="https://www.mlb.com/cubs/sloan-park/transportation">Transportation</ExternalLink>{" · "}<Link href="/sources">Sources</Link></p>
      </div>
    </div>
  );
}
