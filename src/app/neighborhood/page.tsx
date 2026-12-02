import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { OrientationMap } from "@/components/guide/OrientationMap";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { ExternalLink } from "@/components/ui/ExternalLink";

export const metadata = pageMetadata({
  title: "Around Sloan Park | The Illustrated Wrigleyville West Guide",
  description: "Practice fields, two nearby hotels, and Riverview Park. Get your bearings with a simple illustrated guide to the neighborhood around Sloan Park in Mesa.",
  path: "/neighborhood",
});
export default function NeighborhoodPage() {
  return (
    <div className="guide-wrap field-guide">
      <header className="guide-opening">
        <p className="eyebrow">Wrigleyville West · Mesa, Arizona</p>
        <h1>What’s around Sloan Park?</h1>
        <p>Practice fields to the west. Two hotels and a lakeside park to the east. You can enjoy more than the game without going far.</p>
      </header>
      <OrientationMap />
      <div className="neighborhood-stories">
        <article id="place-practice-west">
          <ExperienceArt object="practice" />
          <div><p className="eyebrow">West of the ballpark</p><h2>Watch the Cubs at work.</h2><p>The practice fields let you see another side of spring training. Find the public viewing areas and check the day’s workout schedule before going.</p><span id="place-practice-main" /><span id="place-performance-center" /><Link href="/watch-practice" className="text-link">Where to watch practice</Link></div>
        </article>
        <article id="place-courtyard">
          <ExperienceArt object="stay" />
          <div><p className="eyebrow">Next to Sloan Park</p><h2>Stay close enough to walk.</h2><p>Courtyard Mesa and Sheraton Mesa at Wrigleyville West are the two nearby hotels to start with for a trip centered on Cubs baseball.</p><span id="place-sheraton" /><span id="place-hyatt-place" /><Link href="/where-to-stay" className="text-link">Compare the two hotels</Link></div>
        </article>
        <article id="place-riverview-park">
          <ExperienceArt object="transport" />
          <div><p className="eyebrow">East of the ballpark</p><h2>Take a break at Riverview Park.</h2><p>A lake, walking paths, a playground, and a seasonal splash pad give everyone something to do between games. Check the city’s current splash-pad hours.</p><Link href="/beyond-baseball" className="text-link">Explore Riverview Park</Link></div>
        </article>
        <article id="place-mesa-riverview">
          <ExperienceArt object="food" />
          <div><p className="eyebrow">A little farther east</p><h2>Find a meal after the game.</h2><p>The nearby hotels offer the closest options. Mesa Riverview has more restaurants beyond the park and Dobson Road.</p><span id="place-bass-pro" /><Link href="/food-and-drink" className="text-link">Where to eat</Link></div>
        </article>
      </div>
      <section id="place-sloan-park" className="neighborhood-address">
        <div><h2>Getting here</h2><p>Sloan Park · 2330 W. Rio Salado Parkway, Mesa, Arizona</p></div>
        <ExternalLink href="https://www.google.com/maps/dir/?api=1&destination=Sloan+Park+Mesa+Arizona" className="text-link">Open driving directions</ExternalLink>
      </section>
      <p className="guide-sources">Sources: <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide">Sloan Park visitor guide</ExternalLink> · <ExternalLink href="https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Riverview-Park">City of Mesa: Riverview Park</ExternalLink> · <Link href="/sources">Sources & illustration credits</Link></p>
    </div>
  );
}
