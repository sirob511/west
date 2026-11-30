import { VacationPlanner } from "@/components/planner/VacationPlanner";
import { pageMetadata } from "@/lib/meta";
import { LaborNotice } from "@/components/schedule/Notices";
export const metadata = pageMetadata({
  title: "Build Your Cubs Spring Training Trip | 2027 Vacation Planner",
  description:
    "Plan a 2–5 day Cubs spring training vacation: match real game dates to your stay, save experiences, share and print your Mesa itinerary.",
  path: "/my-trip",
});
export default function MyTripPage() {
  return (
    <div className="guide-wrap planner-page">
      <header className="planner-page-intro">
        <p className="eyebrow">Your spring training, figured out</p>
        <h1>
          A little planning.
          <br />
          <em>A lot to look forward to.</em>
        </h1>
        <p>
          Choose your dates and your people. We’ll put the games and the good
          stuff around them in one place.
        </p>
      </header>
      <VacationPlanner />
      <LaborNotice />
    </div>
  );
}
