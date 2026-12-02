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
  { number: 1, label: "Field 1 · Red Lot", description: "A children’s autograph area for ages 12 and under was reported next to Field 1 and the Red Lot in 2026. Ask staff whether it’s operating.", x: 34, y: 55 },
  { number: 2, label: "Home Plate Gate", description: "The player walkway outside the southwest side of the stadium. Players sometimes stop here, generally for children.", x: 43.5, y: 73 },
];
const reentryQuestion = "Can I leave the ballpark to try for an autograph?";
const reentryAnswer = "The 2026 rules do not allow re-entry. Try outside before entering Sloan Park; check the current rules for your visit.";

export default function AutographsPage() {
  return (
    <div className="guide-wrap field-guide autograph-guide">
      <header className="guide-opening"><h1>Cubs autographs</h1></header>
      <section aria-label="Autograph locations">
        <span id="field-1" className="map-guide-anchor" />
        <span id="home-plate-gate" className="map-guide-anchor" />
        <OrientationMap landmarks={autographPlaces} caption="Reported areas · Markers approximate · Follow staff directions" />
      </section>
      <div className="map-guide-support">
        <section aria-labelledby="autograph-when">
          <h2 id="autograph-when">When</h2>
          <p><strong>Before a home game,</strong> as players head from practice to Sloan Park. There is no scheduled signing time.</p>
          <p>For Field 1, check the <ExternalLink href="https://www.mlb.com/cubs/sloan-park/schedule/practice">daily workout schedule</ExternalLink> and ask staff about access.</p>
          <p className="season-note">2027 arrangements are not confirmed. <Link href="/spring-training/2027/updates">Spring training status</Link>.</p>
        </section>
        <section aria-labelledby="autograph-notes">
          <h2 id="autograph-notes">Worth knowing</h2>
          <ul>
            <li>Bring one item and a pen, ready to use.</li>
            <li>Stay in public areas and keep walkways clear.</li>
            <li>Signatures and player appearances are never guaranteed.</li>
          </ul>
          <article><h3>{reentryQuestion}</h3><p>{reentryAnswer} <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide">Official rules</ExternalLink></p></article>
        </section>
      </div>
      <p className="guide-sources">Locations and timing: <ExternalLink href="https://www.bleedcubbieblue.com/chicago-cubs-spring-training/201926/2026-arizona-spring-training-visitors-guide">2026 visitor report</ExternalLink> · <ExternalLink href="https://www.springtrainingconnection.com/autographs/cubs.html">Walkway photos (undated)</ExternalLink></p>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: reentryQuestion, acceptedAnswer: { "@type": "Answer", text: reentryAnswer } }] }} />
    </div>
  );
}
