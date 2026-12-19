import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/data/experience-guides";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { JsonLd } from "@/components/ui/JsonLd";

export function ExperienceGuide({ slug }: { slug: string }) {
  const g = Object.hasOwn(guides, slug) ? guides[slug] : undefined;
  if (!g) notFound();
  const hasPhotos = g.sections.some((section) => section.photo);
  return (
    <div className="guide-wrap field-guide">
      <header className="guide-opening">
        <h1>{g.title}</h1>
        {g.answer && <p>{g.answer}</p>}
      </header>
      <div className={hasPhotos ? "reading-layout reading-layout--photos" : "reading-layout"}>
        <section className="reading-advice" aria-label="What to know">
          {g.sections.map((s, index) => (
            <article key={s.title} className={s.photo ? "reading-photo-stop" : undefined}>
              {s.photo && <PlacePhoto place={s.photo} eager={index === 0} />}
              <div>
                <h2>{s.title}</h2><p>{s.body}</p>
                {s.link && (s.link.href.startsWith("http") ? <ExternalLink href={s.link.href} className="text-link">{s.link.label}</ExternalLink> : <Link href={s.link.href} className="text-link">{s.link.label}</Link>)}
              </div>
            </article>
          ))}
        </section>
        {!hasPhotos && <aside className="reading-aside">
          <ExperienceArt object={g.object} eager />
        </aside>}
      </div>
      {g.faqs.length > 0 && <section className="faq-list" aria-label="Questions">
        {g.faqs.map((f) => <article key={f.q}><h2>{f.q}</h2><p>{f.a}</p></article>)}
      </section>}
      <nav className="related-reading" aria-label="Related guides">
        <Link href={g.id === "autographs" ? "/watch-practice" : "/sloan-park"}>{g.id === "autographs" ? "Watch practice" : "Sloan Park"}</Link>
        <Link href="/neighborhood">Around Sloan Park</Link>
      </nav>
      <p className="guide-sources">{g.sources.map((s, i) => <span key={s.href}>{i > 0 && " · "}<ExternalLink compact href={s.href}>{s.label}</ExternalLink></span>)}</p>
      {g.faqs.length > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />}
    </div>
  );
}
