import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container, SectionHeader, StitchDivider } from "@/components/ui/Section";
import { Vignette } from "@/components/illustrations/Vignette";
import { SloanParkPlan } from "@/components/ballpark/SloanParkPlan";
import { Callout, Checked, SourceRefs } from "@/components/ui/Sources";
import { JsonLd } from "@/components/ui/JsonLd";
import { ballparkFacts, policies, POLICY_SEASON, seatingAreas, wrigleyEchoes } from "@/data/sloan-park";
import { site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Sloan Park Guide: Seating, Shade, Gates, Bag Policy & Parking",
  description:
    "An independent guide to Sloan Park in Mesa, the Cubs' spring training ballpark. Covers seating areas and shade, the lawn, gates, bag rules, parking, getting in, and the ballpark's history.",
  path: "/sloan-park",
});

const faq = [
  {
    q: "Where is Sloan Park?",
    a: "Sloan Park is at 2330 W. Rio Salado Pkwy. in Mesa, Arizona, in the Wrigleyville West neighborhood, just east of the Loop 101 and Loop 202 interchange.",
  },
  {
    q: "What is the Sloan Park bag policy?",
    a: "Under the 2026 policy, bags and backpacks larger than 16 × 16 × 8 inches are not allowed, and neither are hard-sided coolers. Smaller bags and soft coolers are allowed and will be inspected. It is not a clear-bag policy.",
  },
  {
    q: "Which seats at Sloan Park are in the shade?",
    a: "The club says no seat is guaranteed shade. Its general guidance is that most Infield Reserved seats are shaded for the whole game, many Infield Box and Outfield Reserved seats get shade as the game goes on, and the lawn and the Budweiser Rooftop are mostly in the sun.",
  },
  {
    q: "When do the gates open at Sloan Park?",
    a: "Gates open 90 minutes before the scheduled first pitch, according to the club's 2026 guide.",
  },
  {
    q: "Is Sloan Park cashless?",
    a: "Yes. Everything is cashless, including parking. There is a reverse ATM inside the Home Plate Gate that turns cash into a payment card.",
  },
];

export default function SloanParkPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "StadiumOrArena",
            name: "Sloan Park",
            address: { "@type": "PostalAddress", streetAddress: "2330 W. Rio Salado Pkwy.", addressLocality: "Mesa", addressRegion: "AZ", postalCode: "85201", addressCountry: "US" },
            geo: { "@type": "GeoCoordinates", latitude: 33.43139, longitude: -111.88164 },
            maximumAttendeeCapacity: 15000,
            url: `${site.url}/sloan-park`,
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <PageHero
        eyebrow="Ballpark guide"
        title={
          <>
            Sloan <span className="italic text-brick">Park</span>
          </>
        }
        crumbs={[{ href: "/sloan-park", label: "Sloan Park" }]}
        lede={
          <>
            Sloan Park is the Chicago Cubs&rsquo; spring training ballpark in Mesa, Arizona, at 2330 W. Rio Salado Pkwy. It opened in 2014 and holds
            about 15,000 people, counting the lawn, which makes it the largest park in the Cactus League. Here&rsquo;s how it&rsquo;s laid out, where the shade
            is, and what to know before you get to the gate.
          </>
        }
        art={<Vignette variant="ballpark" />}
      >
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
          {[
            ["#at-a-glance", "At a glance"],
            ["#layout", "Layout & gates"],
            ["#seating", "Seating & shade"],
            ["#rules", "Rules"],
            ["#wrigley", "Wrigley touches"],
            ["#faq", "FAQ"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="label rounded-full border-2 border-ink bg-paper px-3 py-1 text-[0.75rem] hover:bg-cream">
              {label}
            </a>
          ))}
        </nav>
      </PageHero>

      <section id="at-a-glance" aria-labelledby="glance-h" className="py-16 sm:py-20">
        <Container>
          <h2 id="glance-h" className="display text-3xl font-semibold sm:text-4xl">
            At a glance
          </h2>
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded border-2 border-ink bg-ink md:grid-cols-3 lg:grid-cols-6">
            {ballparkFacts.map((f) => (
              <div key={f.label} className="bg-paper p-4">
                <dt className="label text-[0.72rem] text-terracotta">{f.label}</dt>
                <dd className="display mt-1 text-2xl font-semibold leading-tight">{f.value}</dd>
                <dd className="mt-1 text-sm text-ink-soft">{f.note}</dd>
              </div>
            ))}
          </dl>
          <div className="prose-guide mt-8 text-lg leading-relaxed">
            <p>
              The ballpark is the centerpiece of a much larger complex. When it opened, the club listed six full practice fields plus a half field, covered batting
              tunnels, two banks of bullpen mounds, and a clubhouse and training building used all year. The City of Mesa owns the complex, which voters approved in
              2010. Reports put the cost at about $84 million for the complex itself and $99 million for the whole project.
            </p>
          </div>
          <SourceRefs ids={["cubs-dedication-2014", "mlb-unveiled-2014", "baseballparks-mock", "wikipedia-sloan", "populous-sloan"]} className="mt-4" />
        </Container>
      </section>

      <section id="layout" aria-labelledby="layout-h" className="border-y-2 border-ink bg-sand py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeader
              eyebrow="Layout & gates"
              id="layout-h"
              title="Home plate in the southwest"
              intro="The field faces northeast, so home plate sits in the southwest corner and the outfield opens toward the north and east. That orientation explains a lot about where the sun falls during an afternoon game."
            />
            <div className="prose-guide mt-6 leading-relaxed">
              <p>
                There are four gates, and all of them open 90 minutes before first pitch. Tickets are mobile only, in the MLB Ballpark app, and everyone goes through a
                walk-through metal detector. Once you&rsquo;re inside, you can&rsquo;t leave and come back.
              </p>
              <p>
                In 2026, rideshare pick-up and drop-off was outside the Right Field Gate, across Sheffield Avenue. The free game-day shuttles from Mesa Riverview and
                Tempe Marketplace stopped at the First Base Gate.
              </p>
            </div>
            <SourceRefs ids={["cubs-guide-2026", "cubs-transportation-2026", "baseballparks-mock"]} className="mt-4" />
          </div>
          <SloanParkPlan />
        </Container>
      </section>

      <section id="seating" aria-labelledby="seating-h" className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Seating & shade"
            id="seating-h"
            title={
              <>
                Pick your spot, <span className="italic text-terracotta">mind the sun</span>
              </>
            }
            intro="The Arizona sun is the biggest thing to plan around at Sloan Park. These notes follow the club's own general guidance. We don't add guesses about individual sections."
          />
          <Callout title="Shade is never guaranteed" className="mt-8 max-w-3xl">
            The club says shade isn&rsquo;t guaranteed in any section. It depends on the date, the start time and the weather. If you need shade for health reasons,
            ask the box office or Fan Services, which is just inside the First Base Gate.
          </Callout>
          <div className="mt-10 overflow-hidden rounded border-2 border-ink">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Sloan Park seating areas and general shade guidance</caption>
              <thead className="bg-navy text-paper">
                <tr className="label text-[0.75rem]">
                  <th scope="col" className="px-4 py-3">Area</th>
                  <th scope="col" className="hidden px-4 py-3 md:table-cell">What it&rsquo;s like</th>
                  <th scope="col" className="px-4 py-3">Sun & shade (club guidance)</th>
                </tr>
              </thead>
              <tbody>
                {seatingAreas.map((s, i) => (
                  <tr key={s.name} className={`align-top ${i % 2 ? "bg-cream" : "bg-paper"}`}>
                    <th scope="row" className="w-1/4 px-4 py-4 font-normal">
                      <span className="display block text-xl font-semibold">{s.name}</span>
                      <span className="mt-1 block text-sm text-ink-soft">{s.where}</span>
                    </th>
                    <td className="hidden px-4 py-4 md:table-cell">{s.feel}</td>
                    <td className="px-4 py-4">
                      <span className="md:hidden">
                        {s.feel}
                        <br />
                      </span>
                      <span className="text-ink-soft md:text-ink">{s.shade}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <SourceRefs ids={["cubs-guide-2026", "cubs-rooftop", "cubs-dedication-2014"]} />
            <Checked date={site.lastReviewed} label={`${POLICY_SEASON} guidance, checked`} />
          </div>
          <p className="mt-6 max-w-3xl text-[0.95rem] leading-relaxed text-ink-soft">
            We&rsquo;re planning a more detailed seating and shade explorer. We won&rsquo;t publish it until it&rsquo;s built on checked stadium geometry and real sun
            angles, because a wrong shade prediction is worse than none. Until then, plan on the general guidance above.
          </p>
        </Container>
      </section>

      <section id="rules" aria-labelledby="rules-h" className="border-y-2 border-ink bg-cream py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow={`Policies · ${POLICY_SEASON} season`}
              id="rules-h"
              title="Before you get to the gate"
              intro={`These are the rules from the club's ${POLICY_SEASON} guide, in plain English. They can change from season to season, so we'll update this when the ${POLICY_SEASON + 1} guide comes out.`}
            />
            <a href="https://www.mlb.com/cubs/sloan-park/guide" className="btn btn-secondary shrink-0 self-start" rel="noopener">
              Official A–Z guide ↗
            </a>
          </div>
          <dl className="mt-10 grid gap-px overflow-hidden rounded border-2 border-ink bg-ink md:grid-cols-2">
            {policies.map((p, i) => (
              <div key={p.topic} className={`bg-paper p-5 sm:p-6 ${i === policies.length - 1 && policies.length % 2 ? "md:col-span-2" : ""}`}>
                <dt className="display text-2xl font-semibold">{p.topic}</dt>
                <dd className="mt-2 leading-relaxed">{p.rule}</dd>
                {p.tip ? (
                  <dd className="mt-3 border-l-4 border-sunset pl-3 text-[0.95rem] leading-relaxed text-ink-soft">
                    <span className="label mr-1 text-[0.7rem] text-terracotta">Our tip</span>
                    {p.tip}
                  </dd>
                ) : null}
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <SourceRefs ids={["cubs-guide-2026", "cubs-transportation-2026"]} />
            <Checked date={site.lastReviewed} label={`${POLICY_SEASON} policies, checked`} />
          </div>
        </Container>
      </section>

      <section id="wrigley" aria-labelledby="wrigley-h" className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Wrigley touches"
            id="wrigley-h"
            title="Familiar, on purpose"
            intro="Sloan Park isn't a replica, but the club built in plenty of small reminders of the North Side when it opened in 2014."
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {wrigleyEchoes.map((e, i) => (
              <li key={e.title} className="ticket p-5">
                <p className="display text-4xl font-semibold italic text-ochre-dark" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="display mt-1 text-xl font-semibold">{e.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{e.body}</p>
              </li>
            ))}
          </ul>
          <SourceRefs ids={["cubs-dedication-2014", "mlb-unveiled-2014", "baseballparks-mock"]} className="mt-6" />
          <h3 className="display mt-14 text-3xl font-semibold">A few numbers worth knowing</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              ["14,486", "fans at the first game, Feb. 27, 2014, a Cactus League record at the time", ["mlb-debut-2014"]],
              ["16,161", "fans on March 8, 2025, announced as a spring training single-game record", ["mlb-record-2025"]],
              ["13", "straight springs, through 2026, that the Cubs led the Cactus League in attendance", ["cactus-attendance-2026"]],
            ].map(([n, t, s]) => (
              <li key={n as string} className="border-t-[3px] border-double border-ink pt-3">
                <p className="display text-5xl font-semibold text-brick">{n as string}</p>
                <p className="mt-1 leading-snug">{t as string}</p>
                <SourceRefs ids={s as string[]} className="mt-1 !text-xs" />
              </li>
            ))}
          </ul>
          <p className="mt-8">
            Want the full story? Read the <Link href="/history" className="link">history of the Cubs in Mesa</Link>.
          </p>
        </Container>
      </section>

      <StitchDivider />

      <section id="faq" aria-labelledby="faq-h" className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <h2 id="faq-h" className="display text-3xl font-semibold sm:text-4xl">
            Quick answers
          </h2>
          <div className="mt-6 divide-y-2 divide-dashed divide-sand-deep border-y-2 border-ink">
            {faq.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {f.q}
                  <span aria-hidden className="text-2xl text-brick transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
