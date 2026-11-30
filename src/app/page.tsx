import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { ExperienceCards } from "@/components/guide/ExperienceCards";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { HotelShortlist } from "@/components/guide/HotelShortlist";
import { homeGames, parts } from "@/data/schedule";
export const metadata = pageMetadata({
  title: "Wrigleyville West | Plan an Amazing Cubs Spring Training Vacation",
  description:
    "An independent illustrated destination guide to Wrigleyville West in Mesa. Build your Cubs spring training vacation: games, practice, autographs, walkable hotels and time together.",
  path: "/",
});
export default function Home() {
  return (
    <>
      <section className="guide-wrap vacation-hero">
        <div className="vacation-hero-copy">
          <p className="eyebrow">
            Wrigleyville West · Mesa, Arizona · Spring 2027
          </p>
          <h1>
            Your Cubs spring.
            <br />
            <em>A vacation to remember.</em>
          </h1>
          <p>
            Baseball is the beginning. Find your home base, get closer to the
            game, and plan the little moments that make the trip.
          </p>
          <div className="intro-actions">
            <Link href="/my-trip" className="btn btn-primary">
              Build my trip →
            </Link>
            <Link href="/experiences" className="text-link">
              Find your experiences
            </Link>
          </div>
          <span className="hero-independent">
            An independent destination guide for fans & their people.
          </span>
        </div>
        <div className="vacation-hero-photo">
          <PlacePhoto eager />
          <span className="photo-postcard">See you in Mesa.</span>
        </div>
      </section>
      <nav
        className="guide-wrap quick-answers"
        aria-label="Start with an answer"
      >
        <Link href="/do-you-need-a-car">
          <small>Do we need a rental car?</small>
          <strong>
            No. Stay close & walk. <span>→</span>
          </strong>
        </Link>
        <Link href="/where-to-stay">
          <small>Where should we stay?</small>
          <strong>
            Two hotels by the ballpark. <span>→</span>
          </strong>
        </Link>
        <Link href="/autographs">
          <small>Can we get an autograph?</small>
          <strong>
            Give yourself a good chance. <span>→</span>
          </strong>
        </Link>
      </nav>
      <section id="explore" className="guide-wrap guide-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The trip is more than the ticket</p>
            <h2>
              What will you come home <em>talking about?</em>
            </h2>
          </div>
          <Link href="/experiences" className="text-link">
            All experiences →
          </Link>
        </div>
        <ExperienceCards />
      </section>
      <section className="planner-feature">
        <div className="guide-wrap planner-feature-inner">
          <ExperienceArt object="transport" />
          <div>
            <p className="eyebrow">A vacation, with the pieces in place</p>
            <h2>
              Your dates. Your people.
              <br />
              <em>Your spring training.</em>
            </h2>
            <p>
              Match your days to real Cubs games. Add practice, a souvenir stop
              or a little park time. Save it, share it, and bring it along.
            </p>
            <Link href="/my-trip" className="btn btn-primary">
              Let’s put your trip together →
            </Link>
            <p className="fine-print">
              No account needed. Your choices stay in your browser.
            </p>
          </div>
          <div className="planner-mini">
            <span className="eyebrow">A little preview</span>
            <strong>Morning at the backfields</strong>
            <span>Check access, then enjoy the rhythm.</span>
            <strong>An afternoon at Sloan Park</strong>
            <span>A real game date. Your kind of seat.</span>
            <strong>Dinner with room to breathe</strong>
            <span>Walk back. Unwind. Do it again.</span>
          </div>
        </div>
      </section>
      <section className="guide-wrap guide-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Choose a game to build around</p>
            <h2>
              First pitch is <em>the starting point.</em>
            </h2>
          </div>
          <Link href="/spring-training/2027" className="text-link">
            Full 2027 schedule →
          </Link>
        </div>
        <div className="home-game-row">
          {homeGames.slice(0, 3).map((g) => {
            const p = parts(g.date);
            return (
              <Link
                href={`/my-trip?trip=1&arrival=${g.date}&days=3&party=family&transport=walk&experiences=game,stay,family`}
                key={g.id}
              >
                <span className="game-date">
                  <small>{p.monthShort}</small>
                  <strong>{p.day}</strong>
                </span>
                <span>
                  <small>{p.weekday} · Sloan Park</small>
                  <strong>Cubs vs. {g.opponentShort}</strong>
                  <span>Plan around this game →</span>
                </span>
              </Link>
            );
          })}
        </div>
        <p className="fine-print">
          Published 2027 schedule; dates and times can change. Check the club’s
          current schedule before booking travel.
        </p>
      </section>
      <section className="pale-section">
        <div className="guide-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Make Wrigleyville West your home base</p>
              <h2>
                Walk to baseball.
                <br />
                <em>Wander back happy.</em>
              </h2>
            </div>
            <Link href="/do-you-need-a-car" className="text-link">
              Make it a car-free trip →
            </Link>
          </div>
          <HotelShortlist />
        </div>
      </section>
      <section className="guide-wrap guide-section destination-feature">
        <PlacePhoto place="park" />
        <div>
          <p className="eyebrow">Welcome to the neighborhood</p>
          <h2>
            There’s a whole place
            <br />
            <em>around the ballpark.</em>
          </h2>
          <p>
            Wrigleyville West is your Mesa base: Sloan Park, the practice
            complex, nearby hotels, Riverview Park and places to eat. Get your
            bearings, then put the map away and enjoy it.
          </p>
          <div className="intro-actions">
            <Link href="/neighborhood" className="text-link">
              Explore the neighborhood →
            </Link>
            <a
              href="/downloads/wrigleyville-west-map.pdf"
              download
              className="text-link"
            >
              Download the area map ↓
            </a>
          </div>
          <Link href="/spring-training-with-a-dog" className="dog-teaser">
            <strong>Bringing your dog?</strong>
            <span>Plan the hotel, game-time care & walks →</span>
          </Link>
        </div>
      </section>
    </>
  );
}
