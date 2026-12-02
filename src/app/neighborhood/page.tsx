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
        <h1>What’s around Sloan Park?</h1>
      </header>
      <OrientationMap />
      <div className="neighborhood-stories">
        <article id="place-practice-west">
          <ExperienceArt object="practice" />
          <div><h2><Link href="/watch-practice">Watch practice →</Link></h2><span id="place-practice-main" /><span id="place-performance-center" /></div>
        </article>
        <article id="place-courtyard">
          <ExperienceArt object="stay" />
          <div><h2><Link href="/where-to-stay">Hotels near Sloan Park →</Link></h2><span id="place-sheraton" /><span id="place-hyatt-place" /></div>
        </article>
        <article id="place-riverview-park">
          <ExperienceArt object="transport" />
          <div><h2><Link href="/beyond-baseball">Riverview Park →</Link></h2></div>
        </article>
        <article id="place-mesa-riverview">
          <ExperienceArt object="food" />
          <div><h2><Link href="/food-and-drink">Eat around the ballpark →</Link></h2><span id="place-bass-pro" /></div>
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
