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
      <section id="your-day" className="guide-section" aria-labelledby="car-free-weekend">
        <h2 id="car-free-weekend">A two-night Cubs spring training trip without a car</h2>
        <ol className="advice-list">
          <li><strong>Day 1:</strong> Take a rideshare from Phoenix Sky Harbor to a <Link href="/where-to-stay">walkable hotel near Sloan Park</Link>. Courtyard and Sheraton are about five minutes from the park on foot.</li>
          <li><strong>Day 2:</strong> Walk to Sloan Park for a <Link href="/spring-training/2027">Cubs home game</Link>. Check <Link href="/watch-practice">practice access and times</Link> before adding a morning visit.</li>
          <li><strong>Day 3:</strong> Walk to Riverview Park before checkout if your flight timing allows, then take a rideshare back to the airport.</li>
        </ol>
      </section>
      <section className="faq-list" aria-label="Visitor questions">
        {visitorQuestions.map((question) => (
          <article id={question.id} key={question.id}>
            <h2>{question.title}</h2>
            {question.id === "stay" && <Link href={question.href} className="faq-guide-link">{question.linkLabel}</Link>}
            <p><strong>{question.lead}</strong> {question.answer}</p>
            {question.id !== "stay" && <Link href={question.href} className="faq-guide-link">{question.linkLabel}</Link>}
          </article>
        ))}
      </section>
    </div>
  );
}
