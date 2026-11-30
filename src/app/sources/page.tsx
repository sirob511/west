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
          {groups.map((g) => {
            const list = sources.filter((s) => s.kind === g.kind);
            if (!list.length) return null;
            return (
              <section key={g.kind} aria-labelledby={`g-${g.kind}`} className="mb-14">
                <h2 id={`g-${g.kind}`} className="display border-b-[3px] border-double border-ink pb-2 text-3xl font-semibold">
                  {g.title}
                </h2>
                <ul className="divide-y-2 divide-dashed divide-sand-deep">
                  {list.map((s) => (
                    <li key={s.id} id={s.id} className="scroll-mt-28 py-5 target:bg-peach/40">
                      <p className="label text-[0.72rem] text-terracotta">{s.publisher}</p>
                      <h3 className="mt-1 text-lg font-semibold leading-snug">
                        <a href={s.url} className="hover:text-brick hover:underline" rel="noopener">
                          {s.title} ↗
                        </a>
                      </h3>
                      <p className="mt-1.5 leading-relaxed text-ink-soft">
                        <span className="font-semibold text-ink">Supports: </span>
                        {s.supports}
                      </p>
                      {s.note ? <p className="mt-1 text-sm text-ink-soft">{s.note}</p> : null}
                      <p className="mt-1.5 text-sm text-ink-soft">Checked {formatChecked(s.checked)}</p>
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
