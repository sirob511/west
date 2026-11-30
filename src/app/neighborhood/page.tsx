import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Vignette } from "@/components/illustrations/Vignette";
import { NeighborhoodExplorer } from "@/components/map/NeighborhoodExplorer";
import { PlaceList } from "@/components/map/PlaceList";
import { Callout, SourceRefs } from "@/components/ui/Sources";
import { JsonLd } from "@/components/ui/JsonLd";
import { mapPlaces, walkingMethod } from "@/lib/places";
import { site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Wrigleyville West Map & Neighborhood Guide",
  description:
    "An illustrated, interactive map of Wrigleyville West in Mesa, Arizona: Sloan Park, the Cubs practice fields, Riverview Park, nearby hotels and Mesa Riverview, with walking times.",
  path: "/neighborhood",
});

export default function NeighborhoodPage() {
  const walkable = mapPlaces.filter((p) => p.walk && p.walk.minutes <= 15 && p.public);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Places in and around Wrigleyville West",
          itemListElement: mapPlaces
            .filter((p) => p.public)
            .map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Place",
                name: p.name,
                address: p.address,
                geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
                url: `${site.url}/neighborhood#place-${p.id}`,
              },
            })),
        }}
      />
      <PageHero
        eyebrow="The neighborhood"
        title={
          <>
            Wrigleyville West, <span className="italic text-brick">on foot</span>
          </>
        }
        crumbs={[{ href: "/neighborhood", label: "Neighborhood" }]}
        lede="Wrigleyville West is the neighborhood around Sloan Park, along Rio Salado Parkway in west Mesa. It includes the Cubs' ballpark and practice complex, two hotels across the street, a big city park, and a shopping district a short walk east."
        art={<Vignette variant="map" />}
      />

      <section aria-labelledby="where-heading" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 id="where-heading" className="display text-3xl font-semibold sm:text-4xl">
              Where exactly is it?
            </h2>
            <div className="prose-guide mt-4 text-lg leading-relaxed">
              <p>
                Wrigleyville West is in Mesa, Arizona, on the south side of the Salt River, just east of where Loop 101 meets Loop 202 (the Red Mountain
                Freeway). Rio Salado Parkway runs along its southern edge. Sloan Park&rsquo;s address is 2330 W. Rio Salado Pkwy.
              </p>
              <p>
                There aren&rsquo;t any official boundaries. The name comes from the Cubs&rsquo; 2010 plans and lives on in the two hotel names. The City of Mesa
                treats Wrigleyville West as one part of its larger <strong>Riverview District</strong>, which also includes the UNION office campus and the
                Mesa Riverview shopping center.
              </p>
            </div>
            <SourceRefs ids={["cubs-guide-2026", "selectmesa-riverview", "osm"]} className="mt-4" />
          </div>
          <div>
            <h2 className="display text-3xl font-semibold sm:text-4xl">Within a 15-minute walk</h2>
            <ul className="mt-5 divide-y-2 divide-dashed divide-sand-deep border-y-2 border-ink">
              {walkable.map((p) => (
                <li key={p.id} className="flex items-baseline justify-between gap-4 py-3">
                  <Link href={`#place-${p.id}`} className="font-semibold hover:text-brick hover:underline">
                    {p.name}
                  </Link>
                  <span className="font-[family-name:var(--font-condensed)] text-lg font-semibold whitespace-nowrap text-ink-soft">
                    {p.walk!.minutes} min · {p.walk!.miles} mi
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-soft">{walkingMethod}</p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="map-heading" className="pb-16 sm:pb-20">
        <Container>
          <h2 id="map-heading" className="sr-only">
            Interactive map
          </h2>
          <NeighborhoodExplorer priority />
        </Container>
      </section>

      <section id="places" aria-labelledby="places-heading" className="border-t-2 border-ink bg-cream py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Every place on the map"
            id="places-heading"
            title="The guide, in plain text"
            intro="The same places as the map, in a list you can read anywhere. Numbers match the map pins."
          />
          <div className="mt-12">
            <PlaceList />
          </div>
        </Container>
      </section>

      <section aria-labelledby="walking-heading" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 id="walking-heading" className="display text-3xl font-semibold sm:text-4xl">
              Walking around: what to expect
            </h2>
            <div className="prose-guide mt-4 text-lg leading-relaxed">
              <p>
                The heart of the neighborhood is easy to walk. The hotels, the ballpark gates and the main practice fields are all within a few minutes of each
                other. Inside the complex, streets named Clark, Sheffield and Waveland, and a walking path between the fields and the stadium, link
                everything together.
              </p>
              <p>
                The walk east to Mesa Riverview is longer. Plan on about 20 minutes, partly along Rio Salado Parkway and Dobson Road, which are wide,
                busy streets. On game days in 2026, a free shuttle ran between Mesa Riverview and the ballpark. It&rsquo;s worth using in the afternoon heat.
              </p>
            </div>
          </div>
          <Callout title="Heads-up for walkers">
            Even in February and March, the afternoon sun is strong. Shade between buildings is limited, so bring water and a hat. After dark, stay on the main,
            lit streets.
          </Callout>
        </Container>
      </section>
    </>
  );
}
