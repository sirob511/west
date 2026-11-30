import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/data/experience-guides";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { SaveExperience } from "@/components/planner/SaveExperience";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { JsonLd } from "@/components/ui/JsonLd";
export function ExperienceGuide({ slug }: { slug: string }) {
  const g = Object.hasOwn(guides, slug) ? guides[slug] : undefined;
  if (!g) notFound();
  return (
    <div className="guide-wrap experience-page">
      <header className="answer-hero experience-opening">
        <div>
          <Link href="/experiences" className="breadcrumbs">
            The guide / Experiences
          </Link>
          <p className="eyebrow">{g.label}</p>
          <h1>{g.title}</h1>
          <p>{g.answer}</p>
          <SaveExperience id={g.id} />
        </div>
        {g.id === "family" ? (
          <PlacePhoto place="park" eager />
        ) : (
          <ExperienceArt object={g.object} eager />
        )}
      </header>
      <section className="guide-section experience-advice">
        {g.sections.map((s, i) => (
          <article key={s.title}>
            <span className="advice-number">0{i + 1}</span>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
            {s.link &&
              (s.link.href.startsWith("http") ? (
                <ExternalLink href={s.link.href} className="text-link">
                  {s.link.label} ↗
                </ExternalLink>
              ) : (
                <Link href={s.link.href} className="text-link">
                  {s.link.label} →
                </Link>
              ))}
          </article>
        ))}
      </section>
      <section className="planner-prompt">
        <div>
          <p className="eyebrow">Make it part of your trip</p>
          <h2>
            {g.id === "autographs"
              ? "A possibility, not a promise."
              : "A good day starts with a little room."}
          </h2>
          <p>{g.fit}</p>
        </div>
        <Link href="/my-trip" className="btn btn-primary">
          Open my trip →
        </Link>
      </section>
      <section className="guide-section guide-faq">
        <h2>A couple of useful answers.</h2>
        {g.faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
      <p className="guide-sources">
        Reviewed November 30, 2026 ·{" "}
        {g.sources.map((s, i) => (
          <span key={s.href}>
            {i > 0 && " · "}
            <ExternalLink href={s.href}>{s.label} ↗</ExternalLink>
          </span>
        ))}
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: g.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </div>
  );
}
