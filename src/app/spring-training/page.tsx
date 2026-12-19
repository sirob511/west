import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { SourceRefs } from "@/components/ui/Sources";
import { AwayBallparks } from "@/components/guide/AwayBallparks";
import { awayBallparkDetails } from "@/data/away-ballparks";
import { cactusParks, driving } from "@/lib/places";
import { JsonLd } from "@/components/ui/JsonLd";
import { awayBallparksStructuredData } from "@/lib/structured-data";

export const metadata = pageMetadata({ path: "/spring-training" });

export default function SpringTrainingPage() {
  const parks = cactusParks
    .filter((park) => park.id !== "venue-4629")
    .map((park) => {
      const details = awayBallparkDetails[park.id];
      return {
        id: park.id,
        name: details.name,
        city: park.city,
        teams: park.teams,
        address: details.address,
        quickFact: details.quickFact,
        minutes: driving[park.id].minutes,
        miles: driving[park.id].miles,
      };
    })
    .sort((a, b) => a.minutes - b.minutes);

  return (
    <div className="guide-wrap away-guide">
      <JsonLd data={awayBallparksStructuredData()} />
      <header className="guide-opening away-opening">
        <h1>Cubs away games</h1>
        <p>{parks.length} ballparks · {parks[0].minutes}–{parks[parks.length - 1].minutes} min from Sloan Park</p>
        <nav className="away-guide-links" aria-label="Away-game planning">
          <Link href="/spring-training/2027">2027 Cubs schedule</Link>
          <Link href="/do-you-need-a-car">Rental car?</Link>
        </nav>
      </header>
      <div id="cactus-league" className="away-map-anchor">
        <AwayBallparks parks={parks} />
      </div>
      <div className="away-sources">
        <p>Drive estimates exclude traffic and parking.</p>
        <SourceRefs ids={["statsapi-venues-2027", "osrm", "osm"]} />
        <Link href="/sources#away-ballparks">Ballpark facts & map credits</Link>
      </div>
    </div>
  );
}
