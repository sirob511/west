import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/ui/PageHero";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { SourceRefs } from "@/components/ui/Sources";
import { cactusParks, driving } from "@/lib/places";
export const metadata = pageMetadata({
  title: "Practice, Autographs & More Cactus League Baseball",
  description:
    "Make the most of spring training around Sloan Park: games, morning practice, thoughtful fan etiquette and Cactus League day trips.",
  path: "/spring-training",
});
export default function SpringTrainingPage() {
  const parks = [...cactusParks].sort(
    (a, b) => (driving[a.id]?.minutes ?? 0) - (driving[b.id]?.minutes ?? 0),
  );
  return (
    <>
      <div className="guide-wrap ballpark-opening">
        <PageHero
          eyebrow="February & March in Mesa"
          title={
            <>
              Get closer
              <br />
              <em>to the game.</em>
            </>
          }
          crumbs={[{ href: "/spring-training", label: "Spring training" }]}
          lede="Where to watch workouts, what to know about autographs, and which other ballparks to add to your spring training trip."
        >
          <div className="intro-actions">
            <Link className="btn btn-primary" href="/spring-training/2027">
              Find your 2027 game
            </Link>
            <a className="text-link" href="#practices">
              Watching practice
            </a>
          </div>
        </PageHero>
        <PlacePhoto eager />
      </div>
      <div className="guide-wrap ballpark-nav">
        <nav className="guide-jumps" aria-label="On this page">
          <a href="#practices">Practice fields</a>
          <a href="#autographs">Autographs & kids</a>
          <a href="#cactus-league">Around the league</a>
        </nav>
      </div>
      <section id="practices" className="pale-section">
        <div className="guide-wrap two-column">
          <div>
            <p className="eyebrow">Before the crowd arrives</p>
            <h2 className="editorial-heading">
              A morning
              <br />
              <em>on the backfields.</em>
            </h2>
            <div className="editorial-copy">
              <p>
                The club’s 2026 guide welcomed visitors to public practice
                areas, including the west fields. Fields 3–6 were recommended
                for batting practice and drills.
              </p>
              <p>
                Two main fields sit across Clark Street from the stadium. A path
                connects the practice area with the ballpark, making it easy to
                combine the two.
              </p>
            </div>
            <div className="practice-links">
              <Link
                className="text-link"
                href="/neighborhood#place-practice-main"
              >
                Find the practice fields
              </Link>
              <a rel="noopener noreferrer" target="_blank"
                className="text-link"
                href="https://www.mlb.com/cubs/sloan-park/schedule/practice"
              >
                Check the official daily workout schedule
              </a>
            </div>
          </div>
          <div className="field-notes">
            <article>
              <h3>Check before you head out</h3>
              <p>
                Daily workouts and public access vary. In 2026, non-game-day
                workouts often ran roughly 9 a.m.–12:30 p.m.; these are not
                promised 2027 hours.
              </p>
            </article>
            <article>
              <h3>Keep it simple</h3>
              <p>
                Bring water, a hat and sunscreen. Backfield viewing can mean
                standing in the sun, so pack lightly.
              </p>
            </article>
            <article>
              <h3>A little flexibility helps</h3>
              <p>
                Players, practice locations and autograph opportunities change.
                Let the morning be a bonus, rather than a guarantee.
              </p>
            </article>
          </div>
        </div>
        <div className="guide-wrap">
          <SourceRefs
            ids={["cubs-guide-2026", "mlb-faq-2026", "cubs-workouts"]}
            className="mt-6"
          />
        </div>
      </section>
      <section id="autographs" className="guide-wrap guide-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Our advice for a good morning</p>
            <h2>
              An autograph? <em>A little luck helps.</em>
            </h2>
          </div>
          <p>
            Make the morning about watching baseball. A signature is a bonus;
            access, barriers and player movements can change daily.
          </p>
        </div>
        <div className="autograph-note">
          <p className="eyebrow">Where to start</p>
          <h3>The path near the Home Plate Gate</h3>
          <p>
            Fan reports describe opportunities along the player walkway between
            the practice complex and the stadium, near Clark Street and the Home
            Plate Gate. Stay behind the public barriers and ask staff where
            spectators may wait.
          </p>
          <p>
            A 2026 visitor report also described a kids-only autograph area
            beside Field 1, near the Red Lot, for children 12 and under. Ask
            staff whether it is operating on your visit; it is not a published
            2027 promise.
          </p>
          <SourceRefs
            ids={["spring-connection-autographs", "bcb-2026-visitor"]}
          />
        </div>
        <div className="travel-options">
          <article>
            <h3>Stay in public areas</h3>
            <p>
              Keep paths clear and follow staff directions. Never enter a field,
              restricted area or players’ parking.
            </p>
          </article>
          <article>
            <h3>Be ready, be gracious</h3>
            <p>
              Have one item and a marker ready. Say thank you, and accept it if
              a player keeps walking.
            </p>
          </article>
          <article>
            <h3>Make space for kids</h3>
            <p>
              Let younger fans get a good view. The shared experience is part of
              what makes spring different.
            </p>
          </article>
        </div>
      </section>
      <section id="cactus-league" className="guide-wrap guide-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A little farther afield</p>
            <h2>
              One valley. <em>More baseball.</em>
            </h2>
          </div>
          <p>
            Following an away game? Check the home club’s tickets and leave
            extra time for traffic.
          </p>
        </div>
        <div className="league-grid">
          {parks.map((p) => (
            <article key={p.id}>
              <span>
                {p.name === "Sloan Park"
                  ? "Your home base"
                  : driving[p.id]
                    ? `~${driving[p.id].minutes} min drive`
                    : p.city}
              </span>
              <h3>{p.name}</h3>
              <p>
                {p.city} · {p.teams.join(", ")}
              </p>
            </article>
          ))}
        </div>
        <p className="fine-print">
          Drive times are estimates from Sloan Park, without traffic. Game days
          and rush hour can take longer.
        </p>
        <SourceRefs ids={["statsapi-venues-2027", "osrm", "osm"]} />
        <div className="related-band">
          <div>
            <h2>Make the trip as good as the game.</h2>
            <p>
              Find your home base, plan a meal, and enjoy the time in between.
            </p>
          </div>
          <Link href="/plan-your-visit" className="btn btn-primary">
            Plan your stay
          </Link>
        </div>
      </section>
    </>
  );
}
