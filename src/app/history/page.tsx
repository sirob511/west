import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/ui/PageHero";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { SourceRefs } from "@/components/ui/Sources";
import { history } from "@/data/history";
export const metadata = pageMetadata({
  title: "The Story of Wrigleyville West — How Baseball Came to Mesa",
  description:
    "From the first spring in Mesa to Sloan Park and its neighborhood: the story behind Wrigleyville West.",
  path: "/history",
});
export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="The story of the place"
        title={
          <>
            A Chicago tradition.
            <br />
            <em>An Arizona chapter.</em>
          </>
        }
        crumbs={[{ href: "/history", label: "History" }]}
        lede="The Cubs first came to Mesa in 1952. The city, the ballparks and the neighborhood have changed, but the spring ritual keeps bringing people west."
      />
      <section className="guide-wrap history-opening">
        <PlacePhoto eager />
        <div>
          <p className="eyebrow">What’s in a name?</p>
          <h2 className="editorial-heading">
            Wrigleyville, <em>reimagined.</em>
          </h2>
          <p>
            “Wrigleyville West” began as the name for a proposed Chicago-themed
            district beside a new ballpark. That original vision never fully
            took shape. Today, the name lives on in the hotels and the
            neighborhood around Sloan Park.
          </p>
          <p>
            This guide is about the place that’s here now—and the trip you can
            make of it.
          </p>
          <SourceRefs
            ids={["boysofspring-wwest", "ballparkdigest-wwest"]}
            className="mt-5"
          />
        </div>
      </section>
      <section className="guide-wrap guide-section">
        <div className="section-heading">
          <h2>
            One spring <em>leads to another.</em>
          </h2>
        </div>
        <ol className="history-entries">
          {history.map((e, i) => (
            <li key={`${e.year}-${i}`}>
              <span>{e.year}</span>
              <div>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
                <SourceRefs ids={e.sources} className="mt-3" />
              </div>
            </li>
          ))}
        </ol>
        <div className="related-band">
          <div>
            <h2>Now it’s your turn to come west.</h2>
            <p>Get to know the neighborhood that grew around the game.</p>
          </div>
          <Link className="btn btn-primary" href="/neighborhood">
            Explore the destination
          </Link>
        </div>
      </section>
    </>
  );
}
