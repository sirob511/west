import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container, SectionHeader, StitchDivider } from "@/components/ui/Section";
import { Vignette } from "@/components/illustrations/Vignette";
import { FanDay } from "@/components/home/FanDay";
import { KeyDates, ScheduleLinks } from "@/components/schedule/SchedulePreview";
import { LaborNotice } from "@/components/schedule/Notices";
import { Callout, SourceRefs } from "@/components/ui/Sources";
import { cactusParks, driving } from "@/lib/places";
import { homeGames, games } from "@/data/schedule";

export const metadata = pageMetadata({
  title: "Cubs Spring Training in Mesa: Practices, Autographs & Fan Guide",
  description:
    "How Cubs spring training works at Sloan Park and the Mesa practice complex: which fields are open to watch, autograph etiquette, a day at the ballpark, and every Cactus League ballpark with drive times.",
  path: "/spring-training",
});

const etiquette = [
  ["Wait where fans are allowed to wait", "Stay along the rails and edges of the public fields and walkways. Never step onto a field or into a restricted area, even if it looks quiet."],
  ["Have everything ready", "Have your item and a working marker in hand before a player comes over. Fumbling for a cap means the line has already moved."],
  ["One item, a real thank-you", "Ask for one signature, not a stack. A thank-you, and a little patience, goes a long way."],
  ["Let the kids in front", "Many fans make room for children at the rail. It's a spring training tradition worth keeping."],
  ["Take no for an answer", "Players are at work on a schedule set by coaches. If someone keeps walking, let them go. Don't follow players to their cars or hotels."],
  ["Keep paths clear", "Don't block walkways or gates while you wait. Staff may move fans along at busy times."],
];

export default function SpringTrainingPage() {
  const parks = [...cactusParks].sort((a, b) => (driving[a.id]?.minutes ?? 0) - (driving[b.id]?.minutes ?? 0));
  return (
    <>
      <PageHero
        eyebrow="Fan guide"
        title={
          <>
            Cubs spring training, <span className="italic text-brick">up close</span>
          </>
        }
        crumbs={[{ href: "/spring-training", label: "Spring Training" }]}
        lede="Every February and March, the Cubs hold spring training in Mesa, Arizona. They work out at a practice complex next to Sloan Park and play Cactus League games around the Phoenix area. Here's how to make the most of it."
        art={<Vignette variant="desert" />}
      />

      <section aria-labelledby="season-h" className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="This season"
              id="season-h"
              title="Spring 2027 at a glance"
              intro={`${games.length} games from Feb. 19 to March 23, ${homeGames.length} of them at Sloan Park.`}
            />
            <div className="shrink-0">
              <ScheduleLinks />
            </div>
          </div>
          <div className="mt-8">
            <KeyDates />
          </div>
          <LaborNotice className="mt-6" />
          <p className="mt-4 text-sm text-ink-soft">
            The date pitchers and catchers report for 2027 hasn&rsquo;t been announced. In 2026 they first worked out on Feb. 11, and the full squad followed on
            Feb. 16.
          </p>
          <SourceRefs ids={["mlb-2027-spring-release", "statsapi-2027", "mlb-faq-2026", "ap-labor-2026"]} className="mt-2" />
        </Container>
      </section>

      <StitchDivider />

      <section id="practices" aria-labelledby="practice-h" className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeader
              eyebrow="Watching practice"
              id="practice-h"
              title="The best free show in Mesa"
              intro="Spring training starts well before the first game, and much of it happens where you can watch."
            />
            <div className="prose-guide mt-6 text-lg leading-relaxed">
              <p>
                The Cubs complex around Sloan Park includes a group of practice fields. According to the club&rsquo;s 2026 guide, the fields at the performance
                center and the Riverview baseball complex, including the minor league fields, were open to the public.{" "}
                <strong>Fields 3–6, at the far west end of the complex,</strong> were the club&rsquo;s recommended spot for watching batting practice and other
                drills.
              </p>
              <p>
                On non-game days, workouts often started around 9 a.m. and wrapped up around 12:30 p.m. The schedule changes every day, so check the club&rsquo;s
                daily workout schedule before you go. In 2026, you could also line up along the two main practice fields across Clark Street from the ballpark. A
                walking path connects them to the stadium, so you often see players up close as they move between them.
              </p>
              <p>
                Parking next to the west fields was free on days with workouts but no game.
              </p>
            </div>
            <SourceRefs ids={["cubs-guide-2026", "mlb-faq-2026"]} className="mt-4" />
            <p className="mt-4">
              <Link href="/neighborhood" className="link font-semibold">
                Find the practice fields on the map →
              </Link>
            </p>
          </div>
          <aside className="self-start">
            <div className="ticket p-5">
              <h3 className="eyebrow text-terracotta">Practice-day checklist</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Check the daily workout schedule the evening before.",
                  "Arrive early. In 2026, workouts often ended around 12:30 p.m.",
                  "Bring a hat, sunscreen and water. There's little shade by the fields.",
                  "Pack light. Backfield viewing means standing for a while.",
                  "Let the pros work. Cheer between drills, not during them.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden className="mt-1 inline-block h-4 w-4 shrink-0 rounded-sm border-2 border-ink" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Callout title="No promises" className="mt-5">
              Which players are in camp, which fields they use, and whether anyone stops to sign are up to the club and the players. Nothing on this site guarantees
              an appearance or an autograph.
            </Callout>
          </aside>
        </Container>
      </section>

      <section id="autographs" aria-labelledby="auto-h" className="border-y-2 border-ink bg-sand py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Autograph etiquette"
            id="auto-h"
            title="Be the fan players remember kindly"
            intro="The club doesn't publish an autograph policy for spring training, so this is our own advice, from common courtesy at ballparks everywhere."
          />
          <ol className="mt-10 grid gap-px overflow-hidden rounded border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
            {etiquette.map(([title, body], i) => (
              <li key={title} className="bg-paper p-5">
                <p className="label text-[0.72rem] text-terracotta">Rule {i + 1}</p>
                <h3 className="display mt-1 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="day-h" className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="A day at the ballpark"
            id="day-h"
            title="How a spring day usually goes"
            intro="Spring training runs at an easier pace than the regular season. Here's a typical game day at Wrigleyville West, from the morning workout to sundown."
          />
          <FanDay />
          <p className="mt-8 text-sm text-ink-soft">
            Times and practices follow the club&rsquo;s 2026 guide and change with each season. See the{" "}
            <Link href="/sloan-park#rules" className="link">
              Sloan Park rules
            </Link>{" "}
            before you go.
          </p>
        </Container>
      </section>

      <section id="cactus-league" aria-labelledby="cl-h" className="border-t-2 border-ink bg-cream py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="The Cactus League"
            id="cl-h"
            title="Ten ballparks, one big valley"
            intro="Fifteen MLB clubs train in the Phoenix area, sharing ten ballparks. When the Cubs play on the road, it's usually a short drive, though games out west can take close to an hour."
          />
          <div className="mt-10 overflow-x-auto rounded border-2 border-ink" tabIndex={0} role="region" aria-label="Cactus League ballparks table">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <caption className="sr-only">Cactus League ballparks in 2027 with estimated drive time from Sloan Park</caption>
              <thead className="bg-navy text-paper">
                <tr className="label text-[0.75rem]">
                  <th scope="col" className="px-4 py-3">Ballpark</th>
                  <th scope="col" className="px-4 py-3">City</th>
                  <th scope="col" className="px-4 py-3">2027 spring home of</th>
                  <th scope="col" className="px-4 py-3 text-right">From Sloan Park</th>
                </tr>
              </thead>
              <tbody>
                {parks.map((p, i) => {
                  const d = driving[p.id];
                  const isSloan = p.name === "Sloan Park";
                  return (
                    <tr key={p.id} className={isSloan ? "bg-[#f3e2c4]" : i % 2 ? "bg-cream" : "bg-paper"}>
                      <th scope="row" className="px-4 py-3 font-semibold">
                        {p.name}
                      </th>
                      <td className="px-4 py-3">{p.city}</td>
                      <td className="px-4 py-3 text-[0.95rem]">{p.teams.join(", ")}</td>
                      <td className="px-4 py-3 text-right font-[family-name:var(--font-condensed)] text-lg font-semibold whitespace-nowrap">
                        {isSloan ? "You're here" : d ? `~${d.minutes} min · ${d.miles} mi` : "-"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-soft">
            Drive times are routing estimates without traffic, on OpenStreetMap roads. Game-day and rush-hour traffic will be slower.
          </p>
          <SourceRefs ids={["statsapi-venues-2027", "osrm", "osm"]} className="mt-1" />
        </Container>
      </section>
    </>
  );
}
