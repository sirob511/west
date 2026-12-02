import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { ExploreGuide } from "@/components/guide/ExploreGuide";
import { HomeOpener } from "@/components/guide/HomeOpener";
import { MapArtwork } from "@/components/guide/OrientationMap";

export const metadata = pageMetadata({ path: "/" });
export default function Home() {
  return (
    <div className="guide-wrap illustrated-home">
      <HomeOpener />
      <h1 className="sr-only">Explore Wrigleyville West: Cubs spring training in Mesa</h1>
      <ExploreGuide mapArtwork={<MapArtwork />} />
      <nav className="guide-reading-list" aria-label="More useful guides">
        <Link href="/do-you-need-a-car"><span className="reading-title">Do I need a rental car?</span><span className="reading-arrow" aria-hidden="true">→</span></Link>
        <Link href="/beyond-baseball"><span className="reading-title">Beyond baseball</span><span className="reading-arrow" aria-hidden="true">→</span></Link>
        <Link href="/spring-training-with-a-dog"><span className="reading-title">Visiting with your dog</span><span className="reading-arrow" aria-hidden="true">→</span></Link>
      </nav>
    </div>
  );
}
