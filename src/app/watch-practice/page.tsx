import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { OrientationMap } from "@/components/guide/OrientationMap";
import { activityMapNotes, practiceLandmarks } from "@/data/guide-map";
import { ExternalLink } from "@/components/ui/ExternalLink";

export const metadata = pageMetadata({
  title: "Yes, You Can Watch Cubs Practice | Sloan Park Field Guide",
  description: "Find the public practice fields west of Sloan Park, see the illustrated map, and check the Cubs’ workout schedule before you go.",
  path: "/watch-practice",
});

export default function PracticePage() {
  return (
    <div className="guide-wrap field-guide practice-guide">
      <header className="guide-opening"><h1>Yes, you can watch Cubs practice.</h1></header>
      <section aria-label="Practice fields">
        <span id="west-fields" className="map-guide-anchor" />
        <span id="main-fields" className="map-guide-anchor" />
        <OrientationMap practice landmarks={practiceLandmarks.map(({ href, linkLabel, ...place }) => href === "/watch-practice" ? place : { ...place, href, linkLabel })} />
      </section>
      <div className="map-guide-support">
        <section aria-labelledby="practice-when">
          <h2 id="practice-when">When</h2>
          <p>Check the <ExternalLink href="https://www.mlb.com/cubs/sloan-park/schedule/practice">daily workout schedule</ExternalLink> for your visit. Times and field assignments vary by day.</p>
          <p className="season-note">{activityMapNotes.practice} <Link href="/spring-training/2027/updates">Spring training status</Link>.</p>
          <article><h3>Before a game</h3><p>Leave time to walk back to Sloan Park before first pitch. A game ticket doesn’t guarantee the practice fields will be open.</p></article>
        </section>
        <section aria-labelledby="practice-notes">
          <h2 id="practice-notes">Worth knowing</h2>
          <article><h3>Bring</h3><p>Water, a hat, sunscreen, and comfortable shoes.</p></article>
          <article><h3>Players & autographs</h3><p>Players move between fields, so seeing a favorite player isn’t guaranteed. Practice isn’t a signing session. <Link href="/autographs">Autograph locations</Link>.</p></article>
        </section>
      </div>
      <p className="guide-sources"><ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide">Cubs A–Z guide</ExternalLink> · <ExternalLink href="https://www.mlb.com/cubs/news/cubs-2026-spring-training-information-faq">2026 practice access guidance</ExternalLink></p>
    </div>
  );
}
