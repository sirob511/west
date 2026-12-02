import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { ExperienceCards } from "@/components/guide/ExperienceCards";
import { HomeOpener } from "@/components/guide/HomeOpener";
import { OrientationMap } from "@/components/guide/OrientationMap";

export const metadata = pageMetadata({
  title: "An Illustrated Guide to Cubs Spring Training",
  description: "Watch the Cubs, explore the practice fields, try for an autograph and stay near Sloan Park. An independent illustrated guide to spring training in Mesa, Arizona.",
  path: "/",
});
export default function Home() {
  return (
    <div className="guide-wrap illustrated-home">
      <HomeOpener />
      <header className="guide-opening home-opening">
        <p className="eyebrow">The illustrated guide to Cubs spring training · Mesa, Arizona</p>
        <h1>What will you come home <em>talking about?</em></h1>
        <p>Baseball up close. A morning at practice. That first autograph. Discover what you can do in Wrigleyville West.</p>
      </header>
      <section aria-label="Explore the guide">
        <ExperienceCards headingLevel={2} eager />
      </section>
      <section className="home-area" aria-labelledby="home-area-title">
        <div className="compact-section-heading">
          <div>
            <p className="eyebrow">Get your bearings</p>
            <h2 id="home-area-title">One ballpark. A whole neighborhood.</h2>
          </div>
          <Link href="/neighborhood" className="text-link">Around Sloan Park</Link>
        </div>
        <OrientationMap compact />
      </section>
      <nav className="guide-reading-list" aria-label="More useful guides">
        <Link href="/do-you-need-a-car"><span>Do you need a rental car?</span><strong>Stay close and walk to baseball.</strong></Link>
        <Link href="/beyond-baseball"><span>Between games</span><strong>Lake walks & Riverview Park.</strong></Link>
        <Link href="/spring-training-with-a-dog"><span>Bringing your dog?</span><strong>Hotels, walks & care during games.</strong></Link>
      </nav>
    </div>
  );
}
