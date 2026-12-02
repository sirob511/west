import Link from "next/link";
import { OrientationMap, type OrientationLandmark } from "@/components/guide/OrientationMap";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata({
  title: "Cubs Spring Training Autographs: Where & When",
  description: "Find the Field 1 children’s autograph area and Home Plate Gate near Sloan Park on a street-labeled map, with timing and access advice for Cubs spring training.",
  path: "/autographs",
});

// Approximate areas checked against the parking map in the 2026 visitor report.
// Field 1 is the southern main practice field; Home Plate Gate is southwest.
const autographPlaces: OrientationLandmark[] = [
  { number: 1, label: "Field 1", href: "#field-1", x: 34, y: 55 },
  { number: 2, label: "Home Plate Gate", href: "#home-plate-gate", x: 43.5, y: 73 },
];
const reentryQuestion = "Can I leave the ballpark to try for an autograph?";
const reentryAnswer = "The 2026 rules do not allow re-entry. Try outside before entering Sloan Park; check the current rules for your visit.";

export default function AutographsPage() {
  return (
    <div className="guide-wrap field-guide autograph-guide">
      <header className="guide-opening"><h1>Cubs autographs</h1></header>
      <div className="autograph-layout">
        <section className="autograph-where" aria-labelledby="autograph-where-title">
          <h2 id="autograph-where-title">Where</h2>
          <OrientationMap landmarks={autographPlaces} caption="Reported areas · Markers approximate · Follow staff directions" />
          <div className="autograph-locations">
            <article id="field-1">
              <span className="location-key" aria-hidden="true">1</span>
              <div><h3>Field 1 · Next to the Red Lot</h3><p>Children’s area for ages 12 and under, reported in 2026. Ask staff whether it’s operating.</p></div>
            </article>
            <article id="home-plate-gate">
              <span className="location-key" aria-hidden="true">2</span>
              <div><h3>Home Plate Gate</h3><p>The player walkway outside the stadium. Players sometimes stop here, generally for children.</p></div>
            </article>
          </div>
        </section>
        <section className="autograph-when" aria-labelledby="autograph-when-title">
          <h2 id="autograph-when-title">When</h2>
          <p><strong>Before a home game,</strong> as players head from practice to Sloan Park. There is no scheduled signing time.</p>
          <p>For Field 1, check the <ExternalLink href="https://www.mlb.com/cubs/sloan-park/schedule/practice">daily workout schedule</ExternalLink> and ask staff about access.</p>
          <p className="season-note">2027 arrangements are not confirmed. <Link href="/spring-training/2027/updates">Spring training status</Link>.</p>
        </section>
      </div>
      <section className="autograph-notes" aria-labelledby="autograph-notes-title">
        <h2 id="autograph-notes-title">Worth knowing</h2>
        <ul>
          <li>Bring one item and a pen, ready to use.</li>
          <li>Stay in public areas and keep walkways clear.</li>
          <li>Signatures and player appearances are never guaranteed.</li>
        </ul>
        <details className="rule-details">
          <summary>{reentryQuestion}</summary>
          <div>{reentryAnswer} <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide">Official rules</ExternalLink></div>
        </details>
      </section>
      <p className="guide-sources">Checked December 2, 2026 · Locations and timing: <ExternalLink href="https://www.bleedcubbieblue.com/chicago-cubs-spring-training/201926/2026-arizona-spring-training-visitors-guide">2026 visitor report</ExternalLink> · <ExternalLink href="https://www.springtrainingconnection.com/autographs/cubs.html">Walkway photos (undated)</ExternalLink></p>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: reentryQuestion, acceptedAnswer: { "@type": "Answer", text: reentryAnswer } }] }} />
    </div>
  );
}
