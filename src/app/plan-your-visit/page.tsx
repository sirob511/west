import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container, SectionHeader, StitchDivider } from "@/components/ui/Section";
import { Vignette } from "@/components/illustrations/Vignette";
import { Callout, Checked, SourceRefs } from "@/components/ui/Sources";
import { CategoryIcon } from "@/components/illustrations/CategoryIcon";
import { JsonLd } from "@/components/ui/JsonLd";
import { driving, placeById } from "@/lib/places";
import { site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Plan Your Visit: Hotels Near Sloan Park, Airport, Car-Free Travel & Kids",
  description:
    "Practical planning for Cubs spring training in Mesa, Arizona: getting there from Phoenix Sky Harbor, visiting without a car, hotels within walking distance of Sloan Park, where to eat, and tips for families and the desert sun.",
  path: "/plan-your-visit",
});

const sections = [
  ["#getting-here", "Getting here"],
  ["#car-free", "Without a car"],
  ["#stay", "Where to stay"],
  ["#eat", "Eating & gathering"],
  ["#families", "With kids"],
  ["#sun", "Sun & heat"],
  ["#accessibility", "Accessibility"],
];

export default function PlanPage() {
  const phx = driving.phx;
  const aza = driving.aza;
  const hotels = ["courtyard", "sheraton", "hyatt-place"].map((id) => placeById[id]);

  const carFree = [
    {
      title: "From the airport",
      body: `The quickest option is a rideshare or taxi from Phoenix Sky Harbor, about ${phx?.miles ?? 8} miles and roughly ${phx?.minutes ?? 15} minutes without traffic. The free PHX Sky Train also runs from the terminals to Valley Metro Rail at 44th and Washington streets.`,
      sources: ["phx-sky-train", "osrm"],
    },
    {
      title: "By light rail and bus",
      body: "The light rail doesn't stop at the ballpark. In 2026 the club suggested riding Valley Metro Rail to the Sycamore/Main St station, then taking bus Route 96 (Dobson). That gets you within about a mile of the ballpark. Check Valley Metro for current schedules.",
      sources: ["cubs-transportation-2026", "valley-metro"],
    },
    {
      title: "Free game-day shuttles",
      body: "In 2026, free shuttles ran on game days from Mesa Riverview (about every 20 minutes) and from Tempe Marketplace (about every 30 minutes) to the First Base Gate. They started around late morning for day games and ran until shortly after the final out. Confirm the 2027 details before you rely on them.",
      sources: ["cubs-transportation-2026"],
    },
    {
      title: "Once you're here",
      body: "Stay at one of the two Wrigleyville West hotels and you can walk to the ballpark, the practice fields and Riverview Park. For anything farther, like other Cactus League ballparks, use a rideshare or taxi.",
      sources: ["osm"],
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Plan your visit to Wrigleyville West",
          description: metadata.description,
          dateModified: site.lastReviewed,
          publisher: { "@type": "Organization", name: "WrigleyvilleWest.org", url: site.url },
          about: { "@type": "Place", name: "Wrigleyville West, Mesa, Arizona" },
        }}
      />
      <PageHero
        eyebrow="Plan your visit"
        title={
          <>
            Getting here, <span className="italic text-brick">staying here</span>
          </>
        }
        crumbs={[{ href: "/plan-your-visit", label: "Plan Your Visit" }]}
        lede="The practical side of a spring training trip: airports, a trip without a car, rooms within walking distance, where people eat, and how to handle the desert sun with kids in tow."
        art={<Vignette variant="suitcase" />}
      >
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
          {sections.map(([href, label]) => (
            <a key={href} href={href} className="label rounded-full border-2 border-ink bg-paper px-3 py-1 text-[0.75rem] hover:bg-cream">
              {label}
            </a>
          ))}
        </nav>
      </PageHero>

      <section id="getting-here" aria-labelledby="gh-h" className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeader eyebrow="Getting here" id="gh-h" title="Two airports, one short drive" />
            <dl className="mt-8 space-y-6">
              <div className="ticket p-5">
                <dt className="label text-[0.75rem] text-terracotta">Phoenix Sky Harbor International (PHX)</dt>
                <dd className="display mt-1 text-3xl font-semibold">
                  ~{phx?.minutes ?? 15} min · {phx?.miles ?? 8} mi
                </dd>
                <dd className="mt-1 text-ink-soft">The closest major airport, west of the ballpark.</dd>
              </div>
              <div className="ticket p-5">
                <dt className="label text-[0.75rem] text-terracotta">Phoenix–Mesa Gateway (AZA)</dt>
                <dd className="display mt-1 text-3xl font-semibold">
                  ~{aza?.minutes ?? 35} min · {aza?.miles ?? 22} mi
                </dd>
                <dd className="mt-1 text-ink-soft">A smaller airport southeast of Mesa, served by fewer airlines.</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm text-ink-soft">Drive estimates are without traffic. Leave extra time on game days.</p>
            <SourceRefs ids={["osrm", "osm"]} className="mt-1" />
          </div>
          <div>
            <h3 className="display text-2xl font-semibold">Driving in</h3>
            <div className="prose-guide mt-3 leading-relaxed">
              <p>The club&rsquo;s 2026 directions:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong>Loop 202 (Red Mountain Fwy):</strong> take exit 10 for Dobson Road. The ballpark lots are about 0.4 miles from the exit.
                </li>
                <li>
                  <strong>Loop 101:</strong> take exit 52 for Rio Salado Parkway and head east about 0.7 miles.
                </li>
              </ul>
              <p className="mt-4">
                Game-day parking is paid, cashless and first come, first served. The lots open four hours before first pitch. In 2026, parking was free on days with
                workouts but no game. The club hasn&rsquo;t published a 2027 parking price, so we don&rsquo;t list one.
              </p>
            </div>
            <SourceRefs ids={["cubs-transportation-2026", "cubs-guide-2026"]} className="mt-3" />
          </div>
        </Container>
      </section>

      <section id="car-free" aria-labelledby="cf-h" className="border-y-2 border-ink bg-sand py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Without a car"
            id="cf-h"
            title="Yes, you can skip the rental car"
            intro="It takes a little planning, but a car-free trip works well if you stay close to the ballpark."
          />
          <ol className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {carFree.map((s, i) => (
              <li key={s.title} className="ticket flex flex-col p-5">
                <p className="display text-5xl font-semibold italic text-ochre-dark" aria-hidden>
                  {i + 1}
                </p>
                <h3 className="display mt-1 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{s.body}</p>
                <SourceRefs ids={s.sources} className="mt-3 !text-xs" />
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.95rem] text-ink-soft">
            Rideshare drop-off and pick-up on game days in 2026 was outside the Right Field Gate, across Sheffield Avenue.
          </p>
        </Container>
      </section>

      <section id="stay" aria-labelledby="stay-h" className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Where to stay"
            id="stay-h"
            title="Rooms within walking distance"
            intro="Only two hotels are right across from the ballpark, and both carry the Wrigleyville West name. If walking to the game matters to you, book early."
          />
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {hotels.map((h) => (
              <li key={h.id} className="ticket flex flex-col p-6">
                <p className="label flex items-center gap-2 text-[0.72rem] text-navy">
                  <CategoryIcon category="hotel" className="h-5 w-5" /> Hotel
                </p>
                <h3 className="display mt-2 text-2xl font-semibold leading-tight">{h.name}</h3>
                <p className="mt-1 text-sm text-ink-soft">{h.address}</p>
                {h.walk ? (
                  <p className="mt-3 font-[family-name:var(--font-condensed)] text-xl font-semibold text-brick">
                    ~{h.walk.minutes} min walk to Sloan Park
                  </p>
                ) : null}
                <p className="mt-3 flex-1 leading-relaxed">{h.summary}</p>
                <SourceRefs ids={h.sources} className="mt-4 !text-xs" />
              </li>
            ))}
          </ul>
          <Callout title="How we choose hotels" className="mt-8 max-w-3xl">
            We only list hotels we could verify and measure from the ballpark. We don&rsquo;t take commissions or payments for listings. There are many more hotels
            across Mesa and Tempe. Most mean a short drive or rideshare to the game.
          </Callout>
        </Container>
      </section>

      <StitchDivider />

      <section id="eat" aria-labelledby="eat-h" className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeader eyebrow="Eating & gathering" id="eat-h" title="Where fans eat before and after games" />
            <div className="prose-guide mt-6 text-lg leading-relaxed">
              <p>
                Let&rsquo;s be honest: Wrigleyville West isn&rsquo;t a bar-and-restaurant district like the one around Wrigley Field. The Chicago-style
                entertainment district that was pitched in 2010 never got built. On game days, food here comes from three places.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  <strong>The ballpark itself.</strong> Concessions are cashless, and gates open 90 minutes early, which leaves time for lunch inside.
                </li>
                <li>
                  <strong>The hotels.</strong> The Sheraton has a sports bar and grill called Stats, and the Courtyard has its own restaurant and bar. Check their hours,
                  since they change.
                </li>
                <li>
                  <strong>Mesa Riverview.</strong> The shopping center about a 20-minute walk east has the nearest group of sit-down and quick-service restaurants,
                  mostly national chains. In 2026 a free shuttle ran from there to the ballpark on game days.
                </li>
              </ul>
              <p className="mt-4">
                For local, independent restaurants and nightlife, downtown Mesa and Tempe are a short drive or rideshare away.
              </p>
            </div>
            <SourceRefs ids={["ballparkdigest-wwest", "marriott-sheraton-dining", "travelweekly-courtyard", "wikipedia-mesa-riverview", "cubs-transportation-2026"]} className="mt-4" />
          </div>
          <Callout title="Why we don't list more restaurants">
            Restaurants open, close and change hours all the time. We&rsquo;d rather point you to a few places we could confirm than publish a long list that goes
            stale. As we confirm more independent spots, we&rsquo;ll add them.
          </Callout>
        </Container>
      </section>

      <section id="families" aria-labelledby="fam-h" className="border-y-2 border-ink bg-cream py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="With kids"
            id="fam-h"
            title="A ballpark with a playground next door"
            intro="Spring training may be the most kid-friendly baseball there is, and Wrigleyville West is set up for it."
          />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Riverview Park", "Right next door: a 155-acre city park with a fishing lake, a shaded playground with a 50-foot climbing tower, and a splash pad whose hours change by season. Open sunrise to 10 p.m.", ["mesa-riverview-park"]],
              ["Kids Run the Bases", "After Sunday home games, weather permitting, kids 13 and under can run the bases. Listen for the instructions during the game.", ["cubs-guide-2026"]],
              ["Strollers", "Collapsible strollers are allowed if they fit under your seat or lie flat on the lawn. In 2026, stroller parking was in the Kids Zone in the northeast corner of the ballpark.", ["cubs-guide-2026"]],
              ["The lawn", "Kids can stretch out on a blanket on the outfield berm. Blankets and towels are allowed; chairs aren't. There's little shade out there, so pack hats and sunscreen.", ["cubs-guide-2026"]],
            ].map(([title, body, src]) => (
              <li key={title as string} className="border-t-[3px] border-double border-ink pt-4">
                <h3 className="display text-xl font-semibold">{title as string}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{body as string}</p>
                <SourceRefs ids={src as string[]} className="mt-2 !text-xs" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="sun" aria-labelledby="sun-h" className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeader eyebrow="Sun & heat" id="sun-h" title="The desert sun doesn't take spring off" />
            <div className="prose-guide mt-6 text-lg leading-relaxed">
              <p>
                Even when the air feels mild, the Arizona sun is strong, and a day game can mean several hours outdoors. Plan as carefully for the sun as you would for
                rain at Wrigley.
              </p>
              <p>
                Aerosol cans, including spray sunscreen, aren&rsquo;t allowed in the ballpark, so put sunscreen on before you leave. You can bring an empty refillable bottle
                and use the filling stations near the restrooms.
              </p>
            </div>
            <SourceRefs ids={["cubs-guide-2026"]} className="mt-4" />
          </div>
          <div className="ticket p-6">
            <h3 className="eyebrow text-terracotta">What to bring to the ballpark</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "Tickets loaded in the MLB Ballpark app",
                "A card or phone wallet (it's cashless)",
                "A hat and sunglasses",
                "Lotion sunscreen, already on",
                "An empty refillable bottle",
                "A blanket if you're on the lawn",
                "A small bag, under 16 × 16 × 8 in.",
                "A light layer for night games",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span aria-hidden className="mt-1 inline-block h-4 w-4 shrink-0 rounded-sm border-2 border-ink" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink-soft">
              Leave at home: chairs, hard coolers, glass, cans, aerosols and selfie sticks. See all the{" "}
              <Link href="/sloan-park#rules" className="link">
                ballpark rules
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <section id="accessibility" aria-labelledby="acc-h" className="border-t-2 border-ink bg-sand py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeader eyebrow="Accessibility" id="acc-h" title="Getting around comfortably" />
          <div className="prose-guide mt-6 text-lg leading-relaxed">
            <p>
              In 2026, accessible parking was in the Blue and Yellow Lots, and a free accessible golf-cart shuttle ran from several lots to the Center Field and Right
              Field Gates. Medical bags are exempt from the bag-size limit, and service dogs that assist guests with disabilities are allowed.
            </p>
            <p>
              Fan Services is just inside the First Base Gate. For specific seating or mobility needs, it&rsquo;s best to contact the club&rsquo;s ticket office before
              your game.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <SourceRefs ids={["cubs-transportation-2026", "cubs-guide-2026"]} />
            <Checked date={site.lastReviewed} label="2026 details, checked" />
          </div>
        </Container>
      </section>
    </>
  );
}
