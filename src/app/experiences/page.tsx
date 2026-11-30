import { ExperienceCards } from "@/components/guide/ExperienceCards";
import { pageMetadata } from "@/lib/meta";
export const metadata = pageMetadata({
  title: "Cubs Spring Training Experiences in Wrigleyville West",
  description:
    "Choose your spring training experiences: games, practice, autographs, souvenirs, hotels, food, family outings and a trip with your dog.",
  path: "/experiences",
});
export default function Experiences() {
  return (
    <div className="guide-wrap">
      <header className="answer-hero">
        <p className="eyebrow">Make this your kind of vacation</p>
        <h1>
          Come for the Cubs.
          <br />
          <em>Make a trip of it.</em>
        </h1>
        <p>
          Pick the experiences your people will love. Read the practical guide,
          then save a place for it in your trip.
        </p>
      </header>
      <h2 className="sr-only">Choose your experiences</h2>
      <ExperienceCards all />
    </div>
  );
}
