import Link from "next/link";
import { sourceById } from "@/data/sources";
import { formatChecked } from "@/data/site";

/** Compact, visible source references that link to the registry on /sources. */
export function SourceRefs({ ids, className = "", prefix = "Sources" }: { ids: readonly string[]; className?: string; prefix?: string }) {
  const list = ids.map((id) => sourceById[id]).filter(Boolean);
  if (!list.length) return null;
  return (
    <p className={`source-refs text-sm text-ink-soft ${className}`}>
      <span className="label mr-1.5 text-[0.7rem] text-ink-soft">{list.length === 1 ? prefix.replace(/s$/, "") : prefix}:</span>
      {list.map((s, i) => (
        <span key={s.id}>
          <Link href={`/sources#${s.id}`} className="underline decoration-sand-deep decoration-1 underline-offset-2 hover:text-ink hover:decoration-ink">
            {s.publisher.replace(/ \(.*\)$/, "").replace(/, \d{4}$/, "")}
          </Link>
          {i < list.length - 1 ? <span aria-hidden> · </span> : null}
        </span>
      ))}
    </p>
  );
}

export function Checked({ date, label = "Checked", className = "" }: { date: string; label?: string; className?: string }) {
  return (
    <p className={`verify-badge inline-flex items-center gap-1.5 rounded-full border border-sage-dark/40 bg-sage/15 px-2.5 py-1 text-sage-dark ${className}`}>
      <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
        <path d="M2 6.5 L5 9 L10 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {label} {formatChecked(date)}
    </p>
  );
}

export function Callout({
  title,
  children,
  tone = "note",
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  tone?: "note" | "alert";
  className?: string;
}) {
  const alert = tone === "alert";
  return (
    <aside
      className={`rounded border-2 p-4 sm:p-5 ${alert ? "border-brick bg-[#f7e1d3]" : "border-ink/70 bg-cream"} ${className}`}
      aria-label={title}
    >
      <p className={`label text-[0.8rem] ${alert ? "text-brick" : "text-ink"}`}>{title}</p>
      <div className="mt-1.5 text-[0.98rem] leading-relaxed text-ink">{children}</div>
    </aside>
  );
}
