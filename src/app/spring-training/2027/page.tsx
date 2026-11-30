import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { Vignette } from "@/components/illustrations/Vignette";
import { ScheduleTable } from "@/components/schedule/ScheduleTable";
import { KeyDates } from "@/components/schedule/SchedulePreview";
import { LaborNotice, TimesNotice } from "@/components/schedule/Notices";
import { Checked, SourceRefs } from "@/components/ui/Sources";
import { JsonLd } from "@/components/ui/JsonLd";
import { games, homeGames, awayGames, weekendHomeGames, nightHomeGames, scheduleRetrieved, longDate } from "@/data/schedule";
import { site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Cubs Spring Training 2027 Schedule: Sloan Park Home Games & Times",
  description:
    "The full Chicago Cubs 2027 spring training schedule: 32 Cactus League games from Feb. 19 to March 23, including 17 at Sloan Park in Mesa. Shows Arizona times, ballparks and drive times, plus a calendar download.",
  path: "/spring-training/2027",
});

export default function Schedule2027Page() {
  const splitDays = [...new Set(games.filter((g) => g.splitSquad).map((g) => g.date))];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Chicago Cubs 2027 spring training home games at Sloan Park",
          itemListElement: homeGames.map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "SportsEvent",
              name: `${g.opponent} at Chicago Cubs (spring training)`,
              startDate: g.date,
              eventStatus: "https://schema.org/EventScheduled",
              location: {
                "@type": "StadiumOrArena",
                name: "Sloan Park",
                address: { "@type": "PostalAddress", streetAddress: "2330 W. Rio Salado Pkwy.", addressLocality: "Mesa", addressRegion: "AZ", postalCode: "85201", addressCountry: "US" },
              },
              homeTeam: { "@type": "SportsTeam", name: "Chicago Cubs" },
              awayTeam: { "@type": "SportsTeam", name: g.opponent },
              url: `${site.url}/spring-training/2027`,
            },
          })),
        }}
      />
      <PageHero
        eyebrow="Spring training 2027"
        title={
          <>
            The 2027 <span className="italic text-brick">schedule</span>
          </>
        }
        crumbs={[
          { href: "/spring-training", label: "Spring Training" },
          { href: "/spring-training/2027", label: "2027 Schedule" },
        ]}
        lede={
          <>
            The Cubs play <strong>{games.length} Cactus League games</strong> in spring 2027, from {longDate(games[0].date)} to{" "}
            {longDate(games[games.length - 1].date)}. <strong>{homeGames.length}</strong> are at Sloan Park and {awayGames.length} are on the road. All times
            are Arizona time.
          </>
        }
        art={<Vignette variant="calendar" />}
      >
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Checked date={scheduleRetrieved} label="Schedule checked" />
          <a href="/spring-training/2027/cubs-spring-training-2027.ics" download className="label rounded-full border-2 border-ink bg-paper px-3 py-1 text-[0.75rem] hover:bg-cream">
            ↓ Home games calendar (.ics)
          </a>
        </div>
      </PageHero>

      <section aria-labelledby="key-h" className="py-12 sm:py-16">
        <Container>
          <h2 id="key-h" className="sr-only">
            Key dates
          </h2>
          <KeyDates />
          <LaborNotice className="mt-6" />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="border-t-[3px] border-double border-ink pt-3">
              <p className="display text-4xl font-semibold text-brick">{weekendHomeGames.length}</p>
              <p className="text-ink-soft">weekend home games, for travelers who can only get away for a weekend</p>
            </div>
            <div className="border-t-[3px] border-double border-ink pt-3">
              <p className="display text-4xl font-semibold text-brick">{nightHomeGames.length}</p>
              <p className="text-ink-soft">
                night games at Sloan Park ({nightHomeGames.map((g) => longDate(g.date)).join(" and ")}), when it&rsquo;s cooler and the sky turns colors
              </p>
            </div>
            <div className="border-t-[3px] border-double border-ink pt-3">
              <p className="display text-4xl font-semibold text-brick">{splitDays.length}</p>
              <p className="text-ink-soft">
                split-squad days ({splitDays.map((d) => longDate(d)).join(" and ")}), when the Cubs play two games at once, one at home and one away
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="games-h" className="pb-16 sm:pb-20">
        <Container>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 id="games-h" className="display text-3xl font-semibold sm:text-4xl">
              Every game
            </h2>
            <TimesNotice className="max-w-xl md:text-right" />
          </div>
          <div className="mt-8">
            <ScheduleTable />
          </div>
          <div className="ticket mt-4 grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="display text-2xl font-semibold">Tickets</h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
                Buy Sloan Park tickets from the club&rsquo;s official ticket page. For road games, use the home team&rsquo;s official site. We don&rsquo;t sell tickets
                or earn anything from ticket links. Watch out for resale listings that look official but aren&rsquo;t.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://www.mlb.com/cubs/sloan-park/tickets/single-game" className="btn btn-primary" rel="noopener">
                Official tickets ↗
              </a>
              <a href="https://www.mlb.com/cubs/schedule/spring-training" className="btn btn-secondary" rel="noopener">
                Official schedule ↗
              </a>
            </div>
          </div>
          <SourceRefs ids={["statsapi-2027", "mlb-2027-spring-release", "brewers-2027-release", "suntimes-2027-regular", "cubs-tickets"]} className="mt-6" />
          <p className="mt-6 text-[0.95rem] text-ink-soft">
            New to spring training? Start with the <Link href="/spring-training" className="link">fan guide</Link>, then check the{" "}
            <Link href="/sloan-park#rules" className="link">Sloan Park rules</Link> before game day.
          </p>
        </Container>
      </section>
    </>
  );
}
