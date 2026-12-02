import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { OrientationMap } from "@/components/guide/OrientationMap";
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
      <section aria-label="Places around Sloan Park">
        {/* Keep existing guide links usable while details now live beside the map. */}
        {["practice-west", "practice-main", "performance-center", "courtyard", "sheraton", "hyatt-place", "riverview-park"].map((place) => <span key={place} id={`place-${place}`} />)}
        <OrientationMap />
      </section>
      <nav className="guide-reading-list" aria-label="More around the ballpark">
        <Link href="/food-and-drink" id="place-mesa-riverview"><span id="place-bass-pro" />Eat around the ballpark</Link>
        <Link href="/do-you-need-a-car">Do you need a rental car?</Link>
        <Link href="/spring-training-with-a-dog">Visiting with your dog</Link>
      </nav>
      <section id="place-sloan-park" className="neighborhood-address">
        <div><h2>Getting here</h2><p>Sloan Park · 2330 W. Rio Salado Parkway, Mesa, Arizona</p></div>
        <ExternalLink href="https://www.google.com/maps/dir/?api=1&destination=Sloan+Park+Mesa+Arizona" className="text-link">Open driving directions</ExternalLink>
      </section>
      <p className="guide-sources">Sources: <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide">Sloan Park visitor guide</ExternalLink> · <ExternalLink href="https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Riverview-Park">City of Mesa: Riverview Park</ExternalLink> · <Link href="/sources">Sources & illustration credits</Link></p>
    </div>
  );
}
