import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { OrientationMap, type OrientationLandmark } from "@/components/guide/OrientationMap";
import { ExternalLink } from "@/components/ui/ExternalLink";

export const metadata = pageMetadata({
  title: "Yes, You Can Watch Cubs Practice | Sloan Park Field Guide",
  description: "Find the public practice fields west of Sloan Park, see the illustrated map, and check the Cubs’ workout schedule before you go.",
  path: "/watch-practice",
});

const practicePlaces: OrientationLandmark[] = [
  { number: 1, label: "Fields 3–6", description: "Public workout fields at the west end of the complex. Start here and follow posted access signs and staff directions.", x: 15.5, y: 57 },
  { number: 2, label: "Main practice fields", description: "Across Clark Street from Sloan Park. Watch from public viewing areas when access is open. The performance center building is private.", x: 34.5, y: 44 },
  { number: 3, label: "Sloan Park", description: "The game-day ballpark is east of the practice fields, across Clark Street. Leave time to walk back and enter before first pitch.", href: "/sloan-park", linkLabel: "Game-day details", x: 47, y: 55 },
];

export default function PracticePage() {
  return (
    <div className="guide-wrap field-guide practice-guide">
      <header className="guide-opening"><h1>Yes, you can watch Cubs practice.</h1></header>
      <section aria-label="Practice fields">
        <span id="west-fields" className="map-guide-anchor" />
        <span id="main-fields" className="map-guide-anchor" />
        <OrientationMap practice landmarks={practicePlaces} />
      </section>
      <div className="map-guide-support">
        <section aria-labelledby="practice-when">
          <h2 id="practice-when">When</h2>
          <p>2027 workout times aren’t posted yet. Check the <ExternalLink href="https://www.mlb.com/cubs/sloan-park/schedule/practice">daily workout schedule</ExternalLink> before going.</p>
          <p className="season-note">The lockout may affect access. <Link href="/spring-training/2027/updates">Latest spring training status</Link>.</p>
          <article><h3>Before a game</h3><p>Public access must be open that day. A game ticket does not confirm practice-field access.</p></article>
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
