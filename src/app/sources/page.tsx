import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Section";
import { sources, type Source } from "@/data/sources";
import { formatChecked } from "@/data/site";

export const metadata = pageMetadata({
  title: "Sources",
  description:
    "Every source behind the facts on WrigleyvilleWest.org, with what each one supports and the date it was last checked.",
  path: "/sources",
});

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
      <PageHero
        eyebrow="Sources"
        title={
          <>
            Where our facts <span className="italic text-brick">come from</span>
          </>
        }
        crumbs={[{ href: "/sources", label: "Sources" }]}
        lede="Every fact on this site comes from one of the sources below. Links next to facts on other pages jump here. Each entry says what we used it for and when we last checked it."
      />
      <section className="py-16 sm:py-20">
        <Container className="max-w-5xl">
          <section id="image-credits" className="mb-14">
            <h2 className="display text-3xl font-semibold">
              Photography &amp; illustrations
            </h2>
            <p className="mt-4">
              Real photographs are dated and credited, including actual stadium signage
              in context. The painted baseball objects, travel objects and dog illustration are original
              AI-generated illustrations. We do not use fabricated scenery to
              represent the ballpark, hotels or neighborhood.
            </p>
            <ul className="mt-5 space-y-4">
              <li>
                <strong>Sloan Park, March 2023:</strong>{" "}
                <a rel="noopener noreferrer" target="_blank"
                  className="link"
                  href="https://commons.wikimedia.org/wiki/File:Sloan_Park_during_Spring_Training_(2023).jpg"
                >
                  Photograph by Chew
                </a>
                ,{" "}
                <a rel="noopener noreferrer" target="_blank"
                  className="link"
                  href="https://creativecommons.org/licenses/by/4.0/"
                >
                  CC BY 4.0
                </a>
                . Resized and encoded as WebP; cropped by the page layout.
              </li>
              <li><strong>Sloan Park grandstand, February 2017:</strong>{" "}
                <a target="_blank" rel="noopener noreferrer" className="link" href="https://commons.wikimedia.org/wiki/File:Sloan_Park_(35676163164).jpg">Sloan Park by redlegsfan21</a>,{" "}
                <a target="_blank" rel="noopener noreferrer" className="link" href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>.
                Resized and converted to WebP; display crops vary. The adapted image remains available under the same license. Visible team signs are part of the photographed venue; no endorsement is implied.
              </li>
              <li>
                <strong>Riverview Lake, January 2024:</strong>{" "}
                <a rel="noopener noreferrer" target="_blank"
                  className="link"
                  href="https://www.flickr.com/photos/13769222@N02/53489870776"
                >
                  PXL_20240126_224851829 by Max
                </a>
                ,{" "}
                <a rel="noopener noreferrer" target="_blank"
                  className="link"
                  href="https://creativecommons.org/licenses/by/2.0/"
                >
                  CC BY 2.0
                </a>
                . Cropped WebP obtained from the{" "}
                <a rel="noopener noreferrer" target="_blank"
                  className="link"
                  href="https://outdoorsadventures4u.com/2026/11/11/riverview-lake-fishing-mesa-parking-shore-access/"
                >
                  attributed Riverview Lake article
                </a>
                . No photographer endorsement is implied.
              </li>
              <li>
                <strong>Painted travel illustrations:</strong> created with
                OpenAI’s image generation tool for this guide. Earlier invented
                destination panoramas have been retired. The maps use
                OpenStreetMap geography; the seating illustration is a
                simplified orientation diagram.
              </li>
              <li>
                <strong>Typography:</strong> Fraunces and DM Sans, under the SIL
                Open Font License. DM Sans is hosted locally; the license is
                included with the font files.
              </li>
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
                        <a target="_blank"
                          href={s.url}
                          className="hover:text-brick hover:underline"
                          rel="noopener noreferrer"
                        >
                          {s.title} ↗
                        </a>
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
                      <p className="mt-1.5 text-sm text-ink-soft">
                        Checked {formatChecked(s.checked)}
                      </p>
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
