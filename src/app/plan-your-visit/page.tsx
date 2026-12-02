import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { JsonLd } from "@/components/ui/JsonLd";
import { visitorQuestions } from "@/data/visitor-questions";

export const metadata = pageMetadata({ path: "/plan-your-visit" });

export default function PlanPage() {
  return (
    <div className="guide-wrap visitor-essentials">
      <header className="guide-opening">
        <h1>Visitor essentials</h1>
      </header>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: visitorQuestions.map((question) => ({
          "@type": "Question",
          name: question.title,
          acceptedAnswer: { "@type": "Answer", text: `${question.lead} ${question.answer}` },
        })),
      }} />
      <span id="your-day" />
      <section className="faq-list" aria-label="Visitor questions">
        {visitorQuestions.map((question) => (
          <article id={question.id} key={question.id}>
            <h2>{question.title}</h2>
            <p><strong>{question.lead}</strong> {question.answer}</p>
            <Link href={question.href} className="faq-guide-link">
              {question.linkLabel}
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
