import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { activityMapNotes, foodLandmarks, gameLandmarks } from "@/data/guide-map";
import { AutographsGuide } from "@/components/guide/AutographsGuide";
import { ExploreGuide } from "@/components/guide/ExploreGuide";
import { HomeOpener } from "@/components/guide/HomeOpener";
import { HotelGuide } from "@/components/guide/HotelGuide";
import { OrientationMap } from "@/components/guide/OrientationMap";
import { PracticeGuide } from "@/components/guide/PracticeGuide";

export const metadata = pageMetadata({ path: "/" });
export default function Home() {
  return (
    <div className="guide-wrap illustrated-home">
      <HomeOpener />
      <h1 className="sr-only">Explore Wrigleyville West: Cubs spring training in Mesa</h1>
      <ExploreGuide guides={{
        game: <OrientationMap landmarks={gameLandmarks} caption="" />,
        practice: <div className="practice-guide"><PracticeGuide /></div>,
        autographs: <div className="autograph-guide"><AutographsGuide /></div>,
        stay: <HotelGuide home />,
        food: <OrientationMap landmarks={foodLandmarks} caption={activityMapNotes.food} />,
      }} />
      <nav className="guide-reading-list" aria-label="More useful guides">
        <Link href="/do-you-need-a-car"><span className="reading-title">Do I need a rental car?</span><span className="reading-arrow" aria-hidden="true">→</span></Link>
        <Link href="/beyond-baseball"><span className="reading-title">Beyond baseball</span><span className="reading-arrow" aria-hidden="true">→</span></Link>
        <Link href="/spring-training-with-a-dog"><span className="reading-title">Visiting with your dog</span><span className="reading-arrow" aria-hidden="true">→</span></Link>
      </nav>
    </div>
  );
}
