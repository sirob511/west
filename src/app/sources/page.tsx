import { ExternalLink } from "@/components/ui/ExternalLink";
import { pageMetadata } from "@/lib/meta";
import { Container } from "@/components/ui/Section";
import { sources, type Source } from "@/data/sources";
import { historyPhotos } from "@/data/history-photos";
import { awayBallparkDetails } from "@/data/away-ballparks";

export const metadata = pageMetadata({ path: "/sources" });

const groups: { kind: Source["kind"]; title: string }[] = [
  { kind: "official", title: "Official club & league sources" },
  { kind: "government", title: "Government & public agencies" },
  { kind: "data", title: "Data & mapping" },
  { kind: "news", title: "News coverage" },
  { kind: "reference", title: "Reference works" },
  { kind: "industry", title: "Industry & trade publications" },
];

export default function SourcesPage() {
  return (
    <>
      <header className="guide-wrap guide-opening"><h1>Sources & credits</h1></header>
      <section className="pb-12">
        <Container className="max-w-5xl">
          <section id="image-credits" className="mb-14">
            <h2 className="display text-3xl font-semibold">
              Photography &amp; illustrations
            </h2>
            <ul className="mt-5 space-y-4">
              {Object.values(historyPhotos).map((photo) => (
                <li key={photo.src}>
                  <strong>{photo.caption}</strong>{" "}
                  <ExternalLink compact className="link" href={photo.source}>Photograph by {photo.author}</ExternalLink>,{" "}
                  <ExternalLink compact className="link" href={photo.license}>{photo.licenseName}</ExternalLink>.
                  {" "}Displayed image: {photo.changes}.
                </li>
              ))}
              <li>
                <strong>Sloan Park, March 2023:</strong>{" "}
                <ExternalLink compact
                  className="link"
                  href="https://commons.wikimedia.org/wiki/File:Sloan_Park_during_Spring_Training_(2023).jpg"
                >
                  Photograph by Chew
                </ExternalLink>
                ,{" "}
                <ExternalLink compact
                  className="link"
                  href="https://creativecommons.org/licenses/by/4.0/"
                >
                  CC BY 4.0
                </ExternalLink>
                . Resized and encoded as WebP; cropped by the page layout.
              </li>
              <li><strong>Sloan Park grandstand, February 2017:</strong>{" "}
                <ExternalLink compact className="link" href="https://commons.wikimedia.org/wiki/File:Sloan_Park_(35676163164).jpg">Sloan Park by redlegsfan21</ExternalLink>,{" "}
                <ExternalLink compact className="link" href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</ExternalLink>.
                Resized and converted to WebP; display crops vary. The adapted image remains available under the same license. Visible team signs are part of the photographed venue; no endorsement is implied.
              </li>
              <li>
                <strong>Riverview Lake, January 2024:</strong>{" "}
                <ExternalLink compact
                  className="link"
                  href="https://www.flickr.com/photos/13769222@N02/53489870776"
                >
                  PXL_20240126_224851829 by Max
                </ExternalLink>
                ,{" "}
                <ExternalLink compact
                  className="link"
                  href="https://creativecommons.org/licenses/by/2.0/"
                >
                  CC BY 2.0
                </ExternalLink>
                . Cropped WebP obtained from the{" "}
                <ExternalLink compact
                  className="link"
                  href="https://outdoorsadventures4u.com/2026/11/11/riverview-lake-fishing-mesa-parking-shore-access/"
                >
                  attributed Riverview Lake article
                </ExternalLink>
                . No photographer endorsement is implied.
              </li>
              <li id="sloan-park-watercolor" className="scroll-mt-28">
                <strong>Sloan Park illustrations:</strong> AI-assisted watercolor and pictorial-map adaptations of <ExternalLink compact className="link" href="https://commons.wikimedia.org/wiki/File:Sloan_Park_during_Spring_Training_(2023).jpg">Sloan Park during Spring Training (2023), by Chew</ExternalLink>, <ExternalLink compact className="link" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</ExternalLink>. Repainted, simplified and reframed with OpenAI’s image generation tool; the map also changes the viewpoint. Venue signage is part of the scene; no endorsement is implied.
              </li>
              <li>
                <strong>Painted travel illustrations:</strong> created with OpenAI’s image generation tool. The watercolor map uses
                OpenStreetMap geography, with pictorial buildings for recognition. Building heights, roof details and landscaping are illustrative; the seating diagram is schematic.
              </li>
              <li>
                <strong>Typography:</strong> Fraunces and DM Sans, under the SIL
                Open Font License. DM Sans is hosted locally; the license is
                included with the font files.
              </li>
            </ul>
          </section>
          <section id="away-ballparks" className="mb-14 scroll-mt-28">
            <h2 className="display text-3xl font-semibold">Away-game ballparks &amp; map</h2>
            <p className="mt-4">The regional watercolor locator is an AI-assisted adaptation of <ExternalLink compact className="link" href="https://www.openstreetmap.org/copyright">OpenStreetMap geography, © OpenStreetMap contributors</ExternalLink>. Road shapes and the map crop follow the reference; terrain and textures are illustrative. Numbered ballpark positions use MLB venue coordinates. Drive times use OSRM routes without live traffic, rounded to the nearest five minutes; parking and entry time are excluded.</p>
            <ul className="mt-5 space-y-5">
              {Object.entries(awayBallparkDetails).map(([id, park]) => (
                <li key={id}>
                  <h3 className="text-lg font-semibold">{park.name}</h3>
                  <ul className="mt-2 space-y-2">
                    {park.sources.map((source) => <li key={source.url}><ExternalLink compact className="link" href={source.url}>{source.title}</ExternalLink>{" — "}{source.supports}</li>)}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
          {groups.map((g) => {
            const list = sources.filter((s) => s.kind === g.kind);
            if (!list.length) return null;
            return (
              <section
                key={g.kind}
                aria-labelledby={`g-${g.kind}`}
                className="mb-14"
              >
                <h2
                  id={`g-${g.kind}`}
                  className="display border-b-[3px] border-double border-ink pb-2 text-3xl font-semibold"
                >
                  {g.title}
                </h2>
                <ul className="divide-y-2 divide-dashed divide-sand-deep">
                  {list.map((s) => (
                    <li
                      key={s.id}
                      id={s.id}
                      className="scroll-mt-28 py-5 target:bg-peach/40"
                    >
                      <p className="label text-[0.72rem] text-terracotta">
                        {s.publisher}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold leading-snug">
                        <ExternalLink compact
                          href={s.url}
                          className="hover:text-brick hover:underline"
                        >
                          {s.title}
                        </ExternalLink>
                      </h3>
                      <p className="mt-1.5 leading-relaxed text-ink-soft">
                        <span className="font-semibold text-ink">
                          Supports:{" "}
                        </span>
                        {s.supports}
                      </p>
                      {s.note ? (
                        <p className="mt-1 text-sm text-ink-soft">{s.note}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </Container>
      </section>
    </>
  );
}
