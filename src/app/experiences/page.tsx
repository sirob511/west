import { ExperienceCards } from "@/components/guide/ExperienceCards";
import { pageMetadata } from "@/lib/meta";
export const metadata = pageMetadata({
  title: "The Illustrated Cubs Spring Training Guide",
  description: "Explore Cubs spring training: games, practice, autographs, souvenirs, nearby hotels and things to do around Sloan Park.",
  path: "/experiences",
});
export default function Experiences() {
  return (
    <div className="guide-wrap illustrated-home">
      <header className="guide-opening">
        <p className="eyebrow">Wrigleyville West · Mesa, Arizona</p>
        <h1>Explore the guide.</h1>
        <p>What to do, where to go, and the useful details to know before you get there.</p>
      </header>
      <ExperienceCards all headingLevel={2} eager />
    </div>
  );
}
