import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/ui/PageHero";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { GuideArt } from "@/components/illustrations/GuideArt";
import { NeighborhoodExplorer } from "@/components/map/NeighborhoodExplorer";
import { SourceRefs } from "@/components/ui/Sources";
import { mapPlaces } from "@/lib/places";
export const metadata = pageMetadata({
  title: "Explore Wrigleyville West — The Illustrated Neighborhood Guide",
  description:
    "Explore the neighborhood around Sloan Park: an interactive map with hotels, practice fields, Riverview Park, food and walking times.",
  path: "/neighborhood",
});
export default function NeighborhoodPage() {
  return (
    <>
      <PageHero
        eyebrow="Get to know the neighborhood"
        title={
          <>
            There’s more <em>around the corner.</em>
          </>
        }
        crumbs={[{ href: "/neighborhood", label: "Explore the area" }]}
        lede="The ballpark anchors the trip. The lake, the backfields, and a place to put your feet up make it a getaway. Pick a place and start exploring."
      />
      <section className="guide-wrap" aria-labelledby="map-heading">
        <h2 id="map-heading" className="sr-only">
          Explore the neighborhood map
        </h2>
        <div className="download-map-callout"><div><h2>Take the neighborhood with you.</h2><p>A large, two-page map with a numbered key to the places and visitor facilities.</p></div><a className="btn btn-primary" href="/downloads/wrigleyville-west-map.pdf" download>Download the PDF map ↓</a></div>
        <NeighborhoodExplorer priority />
      </section>
      <section className="guide-wrap guide-section" id="places">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Between the games</p>
            <h2>
              Leave room for <em>a little wandering.</em>
            </h2>
          </div>
        </div>
        <article className="place-feature">
          <div className="place-feature-art">
            <PlacePhoto place="park" />
          </div>
          <div>
            <p className="eyebrow">A slower kind of afternoon</p>
            <h2>
              Meet you <em>by the lake.</em>
            </h2>
            <p>
              Riverview Park brings a different pace to the neighborhood: a
              fishing lake, paths, a shaded playground, and a splash pad with
              seasonal hours. It’s an easy addition to a day with the family.
            </p>
            <div className="place-facts">
              <span>Free park outing</span>
              <span>Check seasonal splash-pad hours</span>
            </div>
            <Link href="/beyond-baseball" className="text-link">
              Plan some park time
            </Link>
          </div>
        </article>
        <article className="place-feature">
          <div className="place-feature-art">
            <GuideArt scene="ballpark" />
          </div>
          <div>
            <p className="eyebrow">For the early birds</p>
            <h2>
              Spring starts <em>on the backfields.</em>
            </h2>
            <p>
              The main practice fields sit just west of Sloan Park, with more
              fields farther west. Check daily public access and workout times
              before you go; a little flexibility is part of the experience.
            </p>
            <div className="place-facts">
              <span>Main fields: about 5 minutes on foot</span>
              <span>Workouts vary daily</span>
            </div>
            <Link href="/watch-practice" className="text-link">
              How to watch practice
            </Link>
          </div>
        </article>
      </section>
      <section className="pale-section">
        <div className="guide-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Keep the useful details close</p>
              <h2>
                Your neighborhood <em>shortlist.</em>
              </h2>
            </div>
            <Link href="/plan-your-visit" className="text-link">
              Put your trip together
            </Link>
          </div>
          <div className="neighborhood-list">
            {mapPlaces.map((p) => (
              <article id={`place-${p.id}`} key={p.id}>
                <p className="eyebrow">
                  {p.public
                    ? p.walk
                      ? `About ${p.walk.minutes} min walk`
                      : "The ballpark"
                    : "Private facility"}
                </p>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                {p.link && (
                  <Link className="text-link mt-3" href={p.link.href}>
                    {p.link.label}
                  </Link>
                )}
              </article>
            ))}
          </div>
          <p className="fine-print">
            Walking routes are estimates. Afternoon shade can be limited; take
            water and allow extra time at crossings.
          </p>
          <SourceRefs
            ids={["osm", "mesa-riverview-park", "cubs-guide-2026"]}
            className="mt-4"
          />
        </div>
      </section>
    </>
  );
}
