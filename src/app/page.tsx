import Link from "next/link";
import Image from "next/image";
import { GuideArt } from "@/components/illustrations/GuideArt";
import { TripPlanner } from "@/components/guide/TripPlanner";
import { BookingLink, BookingDisclosure } from "@/components/ui/BookingLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { homeGames, parts } from "@/data/schedule";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/meta";

export const metadata = {
  ...pageMetadata({
    title: "Wrigleyville West — An Illustrated Guide to Mesa, Arizona",
    description: site.description,
    path: "/",
  }),
  title: { absolute: "Wrigleyville West — An Illustrated Destination Guide" },
};
const chapters = [
  {
    scene: "stay" as const,
    tag: "Your home base & getting around",
    title: "Do we need a rental car?",
    body: "Stay beside Sloan Park for a walkable baseball weekend. Visiting other ballparks? Compare a rental with the rides you’ll need.",
    href: "/plan-your-visit#car-free",
    label: "Figure out car or no car",
  },
  {
    scene: "ballpark" as const,
    tag: "Practice, players & autographs",
    title: "Can we see the players up close?",
    body: "Start with the public practice fields. Know where to watch, check daily access, and treat an autograph as a happy bonus.",
    href: "/spring-training#practices",
    label: "Find the backfields & autograph spots",
  },
  {
    scene: "park" as const,
    tag: "Make it a family trip",
    title: "And when we’re not at the game?",
    body: "A lake walk, a playground, a relaxed meal—or another Cactus League ballpark. Leave a little space between the innings.",
    href: "/plan-your-visit#families",
    label: "Plan the time between games",
  },
];
export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          description: site.description,
          url: site.url,
        }}
      />
      <section className="home-opening guide-wrap">
        <div className="home-intro">
          <div>
            <p className="eyebrow">Cubs spring training · Mesa, Arizona</p>
            <h1>
              Come for the baseball.
              <br />
              <em>Make a trip of it.</em>
            </h1>
          </div>
          <div className="home-intro-copy">
            <p>
              The Cubs play at Sloan Park in Mesa. We’ll help you choose a home
              base, work out the driving, catch practice, and make a family trip
              of it.
            </p>
            <Link href="/plan-your-visit" className="text-link">
              Let’s plan your trip
            </Link>
          </div>
        </div>
        <figure className="destination-panorama">
          <Image
            src="/illustrations/mesa-field-guide.webp"
            alt="Original painted panorama inspired by a Mesa ballpark, a park lake, palms and desert mountains."
            width={1942}
            height={809}
            sizes="(max-width: 700px) 100vw, 1280px"
            preload
          />
          <div className="postcard-label">
            <span>Wish you were here</span>
            <strong>Wrigleyville West</strong>
            <small>33.43° N · 111.88° W</small>
          </div>
          <figcaption>
            An illustrated impression of the destination · not to scale
          </figcaption>
        </figure>
        <div className="arrival-strip">
          <p>
            <strong>A place, not just a ballpark.</strong> Your independent
            guide to the neighborhood around Sloan Park.
          </p>
          <a href="#start-exploring">
            Start planning <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <section id="start-exploring" className="guide-wrap guide-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The questions that shape your trip</p>
            <h2>
              First trip? <em>Start here.</em>
            </h2>
          </div>
          <Link href="/neighborhood" className="text-link">
            Meet the neighborhood
          </Link>
        </div>
        <div className="chapter-grid trip-questions">
          {chapters.map((c) => (
            <article className="chapter" key={c.scene}>
              <Link
                href={c.href}
                className="chapter-art"
                tabIndex={-1}
                aria-hidden="true"
              >
                <GuideArt scene={c.scene} />
              </Link>
              <p className="eyebrow">{c.tag}</p>
              <h3>
                <Link href={c.href}>{c.title}</Link>
              </h3>
              <p>{c.body}</p>
              <Link href={c.href} className="text-link">
                {c.label}
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="season-section">
        <div className="guide-wrap season-inner">
          <div>
            <p className="eyebrow">Build a trip around a game</p>
            <h2>
              Your next <em>spring escape.</em>
            </h2>
            <p>
              Start with a game at Sloan Park, then fill in the good stuff
              around it.
            </p>
            <Link href="/spring-training/2027" className="btn btn-primary">
              See the 2027 game dates
            </Link>
            <p className="fine-print">
              Published schedule; confirm dates with the club before booking
              travel.
            </p>
          </div>
          <div className="game-preview">
            {homeGames.slice(0, 3).map((g) => {
              const p = parts(g.date);
              return (
                <Link href="/spring-training/2027" key={g.id}>
                  <span className="game-date">
                    <small>{p.monthShort}</small>
                    <strong>{p.day}</strong>
                  </span>
                  <span>
                    <small>{p.weekday} · Sloan Park</small>
                    <strong>Chicago vs. {g.opponent}</strong>
                  </span>
                  <span className="game-tag">Home game</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="guide-wrap guide-section stay-feature">
        <div className="stay-feature-art">
          <GuideArt scene="stay" />
          <span className="art-caption">
            A little Arizona daydream · original illustration
          </span>
        </div>
        <div className="stay-feature-copy">
          <p className="eyebrow">The stay makes the trip</p>
          <h2>
            Walk to the game.
            <br />
            <em>Wander back happy.</em>
          </h2>
          <p>
            Two hotels sit right by Sloan Park. A nearby room means an easy
            morning, a midday break, and one less drive.
          </p>
          <div className="hotel-shortlist">
            <div>
              <span>
                <strong>Courtyard Mesa</strong>
                <small>About 5 minutes on foot · Outdoor pool</small>
              </span>
              <BookingLink id="courtyard">Check rooms</BookingLink>
            </div>
            <div>
              <span>
                <strong>Sheraton Mesa</strong>
                <small>About 5 minutes on foot · On-site dining</small>
              </span>
              <BookingLink id="sheraton">Check rooms</BookingLink>
            </div>
          </div>
          <BookingDisclosure ids={["courtyard", "sheraton"]} />
          <Link href="/plan-your-visit#stay" className="text-link">
            Compare places to stay
          </Link>
          <p className="fine-print">
            Walking times are estimates. Confirm room rates, dates and
            cancellation terms with the hotel.
          </p>
        </div>
      </section>
      <section className="day-section">
        <div className="guide-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Less research. More sunshine.</p>
              <h2>
                One lovely day, <em>your way.</em>
              </h2>
            </div>
            <p>
              Start with a plan that fits your people.
              <br />
              Leave a little room for the unexpected.
            </p>
          </div>
          <TripPlanner />
        </div>
      </section>
    </>
  );
}
