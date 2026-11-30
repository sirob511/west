import Link from "next/link";
import { categories, mapPlaces, type Category } from "@/lib/places";
import { CategoryIcon } from "@/components/illustrations/CategoryIcon";
import { SourceRefs } from "@/components/ui/Sources";

/** Text version of every map place: the accessible and crawlable alternative to the map. */
export function PlaceList({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const order: Category[] = ["ballpark", "practice", "hotel", "park", "shopping", "landmark"];
  return (
    <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      {order.flatMap((c) =>
        mapPlaces
          .map((p, i) => ({ ...p, n: i + 1 }))
          .filter((p) => p.category === c)
          .map((p) => (
            <li key={p.id} id={`place-${p.id}`} className="flex gap-4">
              <span
                className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink font-[family-name:var(--font-condensed)] text-sm font-bold text-paper"
                style={{ background: categories[p.category].color }}
                aria-hidden
              >
                {p.n}
              </span>
              <div>
                <p className="label flex items-center gap-1.5 text-[0.72rem]" style={{ color: categories[p.category].color }}>
                  <CategoryIcon category={p.category} className="h-4 w-4" />
                  {categories[p.category].label}
                  {!p.public ? <span className="text-ink-soft">· not open to the public</span> : null}
                </p>
                <H className="display mt-1 text-xl font-semibold leading-snug">{p.name}</H>
                <p className="text-sm text-ink-soft">
                  {p.address}
                  {p.walk ? ` · about ${p.walk.minutes} min walk from Sloan Park` : ""}
                </p>
                <p className="mt-2 leading-relaxed">{p.summary}</p>
                {p.link ? (
                  <Link href={p.link.href} className="link mt-1 inline-block text-[0.95rem]">
                    {p.link.label}
                  </Link>
                ) : null}
                <SourceRefs ids={p.sources} className="mt-2 !text-xs" />
              </div>
            </li>
          )),
      )}
    </ul>
  );
}
