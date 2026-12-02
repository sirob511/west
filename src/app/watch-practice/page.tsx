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
        <p className="eyebrow">Watch practice</p>
        <h1>Yes, you can watch Cubs practice.</h1>
        <p>Head to the fields west of Sloan Park during spring training. Public access lets you watch workouts up close; the day’s schedule decides what you’ll see.</p>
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
            <div><dt>When</dt><dd>Check that day’s workout schedule before setting out.</dd></div>
            <div><dt>Bring</dt><dd>Water, a hat, sunscreen, and comfortable shoes.</dd></div>
          </dl>
          <ExternalLink href="https://www.mlb.com/cubs/sloan-park/schedule/practice" className="text-link">Check the Cubs’ practice schedule</ExternalLink>
          <p className="season-note">For spring 2027: workout times are not posted yet, and the lockout may affect access. <Link href="/spring-training/2027/updates" className="text-link">Latest status</Link>. Checked December 2, 2026.</p>
        </aside>
      </div>
      <section className="field-locations" aria-labelledby="field-locations-title">
        <h2 id="field-locations-title" className="sr-only">Find the right fields</h2>
        <article id="west-fields"><span className="location-key">1</span><div><h2>Fields 3–6: the west fields</h2><p>The four-field cluster at the west end of the complex is open to the public for workouts. This is a good place to start. Follow the day’s signs and staff directions.</p></div></article>
        <article id="main-fields"><span className="location-key">2</span><div><h2>The main practice fields</h2><p>These two fields are across Clark Street from Sloan Park. Fans can watch from public viewing areas when access is open. The performance center building is private.</p></div></article>
      </section>
      <section className="guide-details" aria-labelledby="practice-details-title">
        <h2 id="practice-details-title">A few more useful details</h2>
        <details><summary>Will I see a particular player?</summary><p>There is no guarantee. Players move between fields and their work varies by day. Check the posted workout schedule and enjoy whichever part of practice is accessible.</p></details>
        <details><summary>Can I get an autograph?</summary><p>Sometimes, but practice is not a signing session. Stay in public areas and keep walkways clear. <Link href="/autographs">Read the autograph guide</Link> for reported locations and what to bring.</p></details>
        <details><summary>Can I watch practice before a game?</summary><p>When the workout schedule and access allow it, yes. Leave time to walk back, eat, and enter Sloan Park. A game ticket does not confirm that the practice fields will be open.</p></details>
      </section>
      <nav className="related-reading" aria-label="Continue exploring"><Link href="/autographs">Trying for an autograph</Link><Link href="/sloan-park">Seats & game-day essentials</Link></nav>
      <p className="guide-sources">Access background: <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide">Cubs A–Z guide</ExternalLink> · <ExternalLink href="https://www.mlb.com/cubs/news/cubs-2026-spring-training-information-faq">Cubs 2026 spring training FAQ</ExternalLink>. Confirm current arrangements for your visit.</p>
    </div>
  );
}
