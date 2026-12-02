import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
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
      <header className="guide-wrap guide-opening">
        <h1>How the Cubs came to Mesa</h1>
        <p>The Cubs first trained here in 1952. Sloan Park opened in 2014.</p>
      </header>
      <section className="guide-wrap history-opening">
        <PlacePhoto eager />
        <div>
          <h2 className="editorial-heading">
            Where the name came from
          </h2>
          <p>
            “Wrigleyville West” began as the name for a proposed Chicago-themed
            district beside a new ballpark. That original vision never fully
            took shape. Today, the name lives on in the hotels and the
            neighborhood around Sloan Park.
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
            Cubs spring training timeline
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
        <nav className="related-reading" aria-label="Related guide">
          <Link href="/neighborhood">Around Sloan Park</Link>
        </nav>
      </section>
    </>
  );
}
