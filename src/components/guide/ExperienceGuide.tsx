import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/data/experience-guides";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { JsonLd } from "@/components/ui/JsonLd";

export function ExperienceGuide({ slug }: { slug: string }) {
  const g = Object.hasOwn(guides, slug) ? guides[slug] : undefined;
  if (!g) notFound();
  return (
    <div className="guide-wrap field-guide">
      <header className="guide-opening">
        <h1>{g.title}</h1>
        {g.answer && <p>{g.answer}</p>}
      </header>
      <div className="reading-layout">
        <section className="reading-advice" aria-label="What to know">
          {g.sections.map((s) => (
            <article key={s.title}>
              <h2>{s.title}</h2><p>{s.body}</p>
              {s.link && (s.link.href.startsWith("http") ? <ExternalLink href={s.link.href} className="text-link">{s.link.label}</ExternalLink> : <Link href={s.link.href} className="text-link">{s.link.label}</Link>)}
            </article>
          ))}
        </section>
        <aside className="reading-aside">
          <ExperienceArt object={g.object} eager />
        </aside>
      </div>
      {g.faqs.length > 0 && <section className="guide-details" aria-label="Questions">
        {g.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </section>}
      <nav className="related-reading" aria-label="Related guides">
        <Link href={g.id === "autographs" ? "/watch-practice" : "/sloan-park"}>{g.id === "autographs" ? "Watch practice" : "Sloan Park"}</Link>
        <Link href="/neighborhood">Around Sloan Park</Link>
      </nav>
      <p className="guide-sources">Reviewed November 30, 2026 · {g.sources.map((s, i) => <span key={s.href}>{i > 0 && " · "}<ExternalLink href={s.href}>{s.label}</ExternalLink></span>)}</p>
      {g.faqs.length > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />}
    </div>
  );
}
