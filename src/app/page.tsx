import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Container, SectionHeader, StitchDivider } from "@/components/ui/Section";
import { NeighborhoodExplorer } from "@/components/map/NeighborhoodExplorer";
import { SloanParkPlan } from "@/components/ballpark/SloanParkPlan";
import { KeyDates, ScheduleLinks, SchedulePreview } from "@/components/schedule/SchedulePreview";
import { LaborNotice } from "@/components/schedule/Notices";
import { TimelineStrip } from "@/components/history/Timeline";
import { FanDay } from "@/components/home/FanDay";
import { SourceRefs, Checked } from "@/components/ui/Sources";
import { JsonLd } from "@/components/ui/JsonLd";
import { ballparkFacts, wrigleyEchoes } from "@/data/sloan-park";
import { games, homeGames } from "@/data/schedule";
import { driving, placeById } from "@/lib/places";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/meta";

export const metadata = {
  ...pageMetadata({
    title: "Wrigleyville West – Cubs Spring Training & Sloan Park Visitor Guide",
    description: site.description,
    path: "/",
  }),
  title: { absolute: "Wrigleyville West – Cubs Spring Training & Sloan Park Visitor Guide" },
};

export default function Home() {
  const phx = driving.phx;
  const courtyardWalk = placeById["courtyard"].walk;

  const questions = [
    {
      q: "Can I walk from my hotel to the game?",
      a: `Yes, if you stay at Wrigleyville West. The Courtyard and the Sheraton are across the street from the ballpark, about a ${courtyardWalk?.minutes ?? 5}-minute walk to the gates. From hotels around Mesa Riverview, the walk is more like 25–30 minutes.`,
      href: "/plan-your-visit#stay",
      link: "Where to stay",
    },
    {
      q: "Can I visit without renting a car?",
      a: "Yes, with some planning. A rideshare from the airport takes about 15 minutes with no traffic, and the hotels, ballpark, practice fields and park are all within walking distance of each other. The light rail doesn't reach the ballpark, so you'll need a bus connection or a free game-day shuttle.",
      href: "/plan-your-visit#car-free",
      link: "Car-free trip guide",
    },
    {
      q: "Where do fans eat before and after games?",
      a: "Wrigleyville West isn't a restaurant district. On game days most people eat at the ballpark, at the two hotels' restaurants and bars, or at the chain restaurants in Mesa Riverview nearby. On game days in 2026, a free shuttle ran from there to the ballpark.",
      href: "/plan-your-visit#eat",
      link: "Eating and gathering",
    },
    {
      q: "What can families do between games?",
      a: "Riverview Park is right next door. It has a fishing lake, a splash pad that's open in season, and a big shaded playground with a 50-foot climbing tower. After Sunday home games, kids 13 and under can run the bases.",
      href: "/plan-your-visit#families",
      link: "Visiting with kids",
    },
    {
      q: "How far is the airport?",
      a: `Phoenix Sky Harbor (PHX) is about ${phx?.miles ?? 8} miles away, roughly ${phx?.minutes ?? 15} minutes by car without traffic. Phoenix–Mesa Gateway (AZA) is about ${driving.aza?.miles ?? 22} miles. On game days, leave extra time for traffic.`,
      href: "/plan-your-visit#getting-here",
      link: "Getting here",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Wrigleyville West",
            alternateName: "WrigleyvilleWest.org",
            url: site.url,
            description: site.description,
          },
          {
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
            maximumAttendeeCapacity: 15000,
            containedInPlace: { "@type": "Place", name: "Wrigleyville West, Mesa, Arizona" },
          },
        ]}
      />
      <Hero />

      {/* Welcome */}
      <section id="explore" aria-labelledby="welcome-heading" className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Welcome to Wrigleyville West"
              id="welcome-heading"
              title={
                <>
                  A little of the North Side, <span className="italic text-terracotta">set down in the desert.</span>
                </>
              }
            />
            <div className="prose-guide mt-8 text-lg leading-relaxed">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-[family-name:var(--font-display)] first-letter:text-7xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-brick">
                Every February, the Cubs leave Clark and Addison for a stretch of the Salt River valley in Mesa, Arizona. Thousands of Chicagoans
                follow them, for the sunshine, for the baseball, and for a few weeks when the season hasn&rsquo;t had a chance to break anybody&rsquo;s heart.
              </p>
              <p>
                <strong>Wrigleyville West</strong> is the name for the neighborhood around{" "}
                <Link href="/sloan-park">Sloan Park</Link>, the club&rsquo;s spring training ballpark since 2014. The name started as a pitch. Before Mesa
                voters approved the ballpark in 2010, the Cubs sketched out a Chicago-style district of shops, bars and restaurants next door. That
                district never arrived in the form it was pitched.
              </p>
              <p>
                What&rsquo;s here instead suits spring better: a ballpark full of Wrigley touches, a large complex of practice fields that fans can walk up
                to on many mornings, a big city park with a lake and a splash pad, and two hotels across the street that carry the Wrigleyville West name. Spend
                the morning watching a workout, walk over for an afternoon game, and you can be at the pool by the evening.
              </p>
            </div>
            <SourceRefs ids={["boysofspring-wwest", "ballparkdigest-wwest", "cubs-guide-2026", "mesa-riverview-park"]} className="mt-6" />
          </div>

          {/* At-a-glance scorecard */}
          <aside aria-labelledby="glance-heading" className="ticket self-start p-0">
            <div className="flex items-center justify-between border-b-2 border-ink bg-navy px-5 py-3 text-paper">
              <h3 id="glance-heading" className="eyebrow text-sunset">
                At a glance
              </h3>
              <span className="label text-[0.7rem] text-paper/70">Scorecard</span>
            </div>
            <dl className="divide-y-2 divide-dashed divide-sand-deep">
              {[
                ["Where", "Mesa, Arizona, east of Phoenix and next to the Salt River"],
                ["Ballpark", "Sloan Park, about 15,000 capacity"],
                ["Spring 2027", `Feb. 19 – March 23 · ${homeGames.length} home games`],
                ["From PHX", `About ${phx?.miles ?? 8} mi, ~${phx?.minutes ?? 15} min by car`],
                ["Hotel to gate", `About ${courtyardWalk?.minutes ?? 5} minutes on foot`],
                ["Practices", "Some fields open to the public (2026)"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 px-5 py-3">
                  <dt className="label pt-0.5 text-[0.75rem] text-terracotta">{k}</dt>
                  <dd className="text-[0.98rem] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t-2 border-ink px-5 py-3">
              <Checked date={site.lastReviewed} label="Facts checked" />
            </div>
          </aside>
        </Container>
      </section>

      <StitchDivider />

      {/* Neighborhood map */}
      <section aria-labelledby="map-heading" className="py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Explore the neighborhood"
              id="map-heading"
              title="Everything is closer than you think"
              intro="The ballpark, the practice fields, the hotels and Riverview Park all fit within a walk of about a mile. Pick a pin to see what's there and how far it is on foot."
            />
            <Link href="/neighborhood" className="btn btn-secondary shrink-0 self-start lg:self-auto">
              Full neighborhood guide
            </Link>
          </div>
          <div className="mt-10">
            <NeighborhoodExplorer />
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Prefer a list? The <Link href="/neighborhood#places" className="link">neighborhood guide</Link> has every place on the map with addresses and
            walking times.
          </p>
        </Container>
      </section>

      {/* Sloan Park */}
      <section aria-labelledby="sloan-heading" className="border-y-2 border-ink bg-sand py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Discover Sloan Park"
              id="sloan-heading"
              title={
                <>
                  Wrigley echoes, <span className="italic text-brick">desert light</span>
                </>
              }
              intro="Sloan Park opened in 2014 as the biggest ballpark in the Cactus League. It wasn't built as a copy of Wrigley Field, but it borrows enough to feel familiar."
            />
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded border-2 border-ink bg-ink sm:grid-cols-3">
              {ballparkFacts.map((f) => (
                <div key={f.label} className="bg-paper p-3.5">
                  <dt className="label text-[0.7rem] text-terracotta">{f.label}</dt>
                  <dd className="display mt-0.5 text-xl font-semibold leading-tight">{f.value}</dd>
                  <dd className="mt-1 text-xs leading-snug text-ink-soft">{f.note}</dd>
                </div>
              ))}
            </dl>
            <h3 className="eyebrow mt-10 text-ink">Look for</h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {wrigleyEchoes.slice(0, 4).map((e) => (
                <li key={e.title} className="border-l-4 border-brick pl-3">
                  <p className="font-semibold">{e.title}</p>
                  <p className="text-[0.95rem] leading-relaxed text-ink-soft">{e.body}</p>
                </li>
              ))}
            </ul>
            <SourceRefs ids={["cubs-dedication-2014", "baseballparks-mock", "wikipedia-sloan"]} className="mt-6" />
            <Link href="/sloan-park" className="btn btn-primary mt-8">
              The Sloan Park guide
            </Link>
          </div>
          <SloanParkPlan />
        </Container>
      </section>

      {/* Spring training 2027 */}
      <section aria-labelledby="st-heading" className="bg-navy py-20 text-paper sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Spring training 2027"
            id="st-heading"
            tone="paper"
            title={
              <>
                {homeGames.length} home games, <span className="italic text-sunset">{games.length} in all</span>
              </>
            }
            intro="The 2027 Cactus League schedule is out. The Cubs open on the road in Mesa on Feb. 19 against the Athletics, then play their first game at Sloan Park the next day."
          />
          <div className="mt-10">
            <KeyDates tone="paper" />
          </div>
          <LaborNotice className="mt-8 !bg-[#f7e1d3]" />
          <h3 className="eyebrow mt-12 text-sunset">First home games at Sloan Park</h3>
          <div className="mt-5 text-ink">
            <SchedulePreview />
          </div>
          <p className="mt-4 text-sm text-paper/80">
            Arizona time. Start times come from MLB&rsquo;s schedule data and haven&rsquo;t been confirmed by the club yet.
          </p>
          <div className="mt-8 text-ink [&_.btn-secondary]:bg-paper">
            <ScheduleLinks />
          </div>
        </Container>
      </section>

      {/* Fan experience */}
      <section aria-labelledby="fan-heading" className="py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="The fan experience"
            id="fan-heading"
            title={
              <>
                Spring is baseball <span className="italic text-terracotta">with the doors open</span>
              </>
            }
            intro="Spring games count for nothing, and that's what makes them fun. The players are close, the crowds are relaxed, and the day starts well before first pitch."
          />
          <FanDay />
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-soft">
            Practice schedules change daily, and players are never required to stop for fans. Nothing here promises a player appearance or an autograph.{" "}
            <Link href="/spring-training" className="link">
              Read the full fan guide
            </Link>
            , including how to watch practice and autograph etiquette.
          </p>
        </Container>
      </section>

      <StitchDivider />

      {/* Stay and explore */}
      <section aria-labelledby="stay-heading" className="py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Stay and explore"
            id="stay-heading"
            title="The questions everyone asks"
            intro="Answered briefly here, with more detail in the visitor guide."
          />
          <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {questions.map((item, i) => (
              <article key={item.q} className={`flex gap-5 ${i === questions.length - 1 ? "md:col-span-2 md:max-w-[calc(50%-1.5rem)]" : ""}`}>
                <span className="display mt-0.5 text-4xl font-semibold italic text-ochre-dark" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display text-2xl font-semibold leading-snug">{item.q}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{item.a}</p>
                  <Link href={item.href} className="link mt-2 inline-block font-semibold">
                    {item.link} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* History */}
      <section aria-labelledby="history-heading" className="border-y-2 border-ink bg-cream py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="A little history"
              id="history-heading"
              title="The Cubs and Mesa, since 1952"
              intro="The Cubs first came to Mesa in 1952. They left for a while, came back in 1979, and have trained here ever since."
            />
            <Link href="/history" className="btn btn-secondary shrink-0 self-start lg:self-auto">
              The full timeline
            </Link>
          </div>
          <div className="mt-12">
            <TimelineStrip years={["1952", "1979", "2010", "2011", "2014", "2015", "2025"]} />
          </div>
          <p className="mt-2 text-sm text-ink-soft">Scroll sideways for more.</p>
        </Container>
      </section>

      {/* Keep exploring */}
      <section aria-labelledby="keep-heading" className="pt-20 sm:pt-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeader
              align="center"
              eyebrow="Keep exploring"
              id="keep-heading"
              title={
                <>
                  Stay for the <span className="italic text-terracotta">seventh inning</span>
                </>
              }
            />
            <p className="lede mt-5">
              The best spring training trips are slow ones: an early workout, a long lunch, a lawn seat in the afternoon sun. Here&rsquo;s where to go next.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/neighborhood", title: "The neighborhood", body: "Every place on the map, with walking times from the ballpark." },
              { href: "/sloan-park", title: "Sloan Park", body: "Seating areas, gates, bag rules, shade and getting in." },
              { href: "/spring-training", title: "Spring training", body: "Practices, autograph etiquette and the Cactus League." },
              { href: "/plan-your-visit", title: "Plan your visit", body: "Airports, a trip without a car, hotels, kids and the heat." },
            ].map((c, i) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  className={`ticket group flex h-full flex-col p-5 transition-transform hover:-translate-y-1 ${["bg-paper", "bg-peach/50", "bg-sand", "bg-sky/40"][i]}`}
                >
                  <span className="label text-[0.7rem] text-terracotta">Postcard {i + 1} of 4</span>
                  <span className="display mt-2 text-2xl font-semibold">{c.title}</span>
                  <span className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">{c.body}</span>
                  <span className="label mt-4 text-[0.8rem] text-ink group-hover:text-brick">Go →</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
