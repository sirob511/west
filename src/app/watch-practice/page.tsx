import { PracticeGuide } from "@/components/guide/PracticeGuide";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata({ path: "/watch-practice" });

export default function PracticePage() {
  return (
    <div className="guide-wrap field-guide practice-guide">
      <header className="guide-opening">
        <h1><span className="practice-title-desktop">Yes, you can watch Cubs practice.</span><span className="practice-title-mobile">Watch Cubs practice</span></h1>
      </header>
      <PracticeGuide />
    </div>
  );
}
