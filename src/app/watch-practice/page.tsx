import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { OrientationMap } from "@/components/guide/OrientationMap";
import { ExternalLink } from "@/components/ui/ExternalLink";

export const metadata = pageMetadata({
  title: "Yes, You Can Watch Cubs Practice | Sloan Park Field Guide",
  description: "Find the public practice fields west of Sloan Park, see the illustrated map, and check the Cubs’ workout schedule before you go.",
  path: "/watch-practice",
});
export default function PracticePage() {
  return (
    <div className="guide-wrap field-guide practice-guide">
      <header className="guide-opening">
        <h1>Yes, you can watch Cubs practice.</h1>
      </header>
      <div className="practice-layout">
        <section className="practice-map" aria-labelledby="practice-map-title">
          <h2 id="practice-map-title" className="sr-only">Where to watch practice</h2>
          <OrientationMap practice />
        </section>
        <aside className="practice-essentials" aria-labelledby="practice-essentials-title">
          <h2 id="practice-essentials-title">Before you go</h2>
          <dl>
            <div><dt>Where</dt><dd>Public fields west of Sloan Park. Start with Fields 3–6.</dd></div>
            <div><dt>When</dt><dd>2027 workout times aren’t posted yet. <ExternalLink href="https://www.mlb.com/cubs/sloan-park/schedule/practice" className="text-link">Daily workout schedule</ExternalLink></dd></div>
            <div><dt>Bring</dt><dd>Water, a hat, sunscreen, and comfortable shoes.</dd></div>
          </dl>
          <p className="season-note">The lockout may affect access. <Link href="/spring-training/2027/updates" className="text-link">Latest status</Link> · Checked December 2, 2026.</p>
        </aside>
      </div>
      <section className="field-locations" aria-labelledby="field-locations-title">
        <h2 id="field-locations-title" className="sr-only">Find the right fields</h2>
        <article id="west-fields"><span className="location-key">1</span><div><h2>Fields 3–6</h2><p>Public workout fields at the west end of the complex. Follow posted access signs and staff directions.</p></div></article>
        <article id="main-fields"><span className="location-key">2</span><div><h2>The main practice fields</h2><p>These two fields are across Clark Street from Sloan Park. Fans can watch from public viewing areas when access is open. The performance center building is private.</p></div></article>
      </section>
      <section className="guide-details" aria-labelledby="practice-details-title">
        <h2 id="practice-details-title" className="sr-only">Practice questions</h2>
        <details><summary>Will I see a particular player?</summary><p>There is no guarantee. Players move between fields and their work varies by day.</p></details>
        <details><summary>Can I get an autograph?</summary><p>Sometimes, but practice is not a signing session. Stay in public areas and keep walkways clear. <Link href="/autographs">Autograph locations</Link>.</p></details>
        <details><summary>Can I watch practice before a game?</summary><p>When the workout schedule and access allow it, yes. Leave time to walk back, eat, and enter Sloan Park. A game ticket does not confirm that the practice fields will be open.</p></details>
      </section>
      <nav className="related-reading" aria-label="Related guide"><Link href="/sloan-park">Sloan Park seats & game-day essentials →</Link></nav>
      <p className="guide-sources">Access background: <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide">Cubs A–Z guide</ExternalLink> · <ExternalLink href="https://www.mlb.com/cubs/news/cubs-2026-spring-training-information-faq">Cubs 2026 spring training FAQ</ExternalLink>. Confirm current arrangements for your visit.</p>
    </div>
  );
}
