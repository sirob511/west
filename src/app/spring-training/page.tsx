import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { SourceRefs } from "@/components/ui/Sources";
import { AwayBallparks } from "@/components/guide/AwayBallparks";
import { awayBallparkDetails } from "@/data/away-ballparks";
import { cactusParks, driving } from "@/lib/places";

export const metadata = pageMetadata({
  title: "Away-Game Ballparks & Drive Times from Sloan Park",
  description: "Follow the Cubs around the Cactus League: nine away-game ballparks, their teams, an illustrated Valley map and estimated driving times from Sloan Park in Mesa.",
  path: "/spring-training",
});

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
        officialUrl: details.officialUrl,
        quickFact: details.quickFact,
        minutes: driving[park.id].minutes,
        miles: driving[park.id].miles,
      };
    })
    .sort((a, b) => a.minutes - b.minutes);

  return (
    <div className="guide-wrap away-guide">
      <header className="guide-opening away-opening">
        <h1>Away games from Sloan Park</h1>
        <p>Nine other Cactus League ballparks, about {parks[0].minutes}–{parks[parks.length - 1].minutes} minutes from Sloan Park. Hohokam and Scottsdale are the shortest drives.</p>
        <nav className="away-guide-links" aria-label="Away-game planning">
          <Link href="/spring-training/2027">2027 Cubs schedule</Link>
          <Link href="/do-you-need-a-car">Do I need a rental car?</Link>
        </nav>
      </header>
      <div id="cactus-league" className="away-travel-note">
        <p><strong>Every drive starts at Sloan Park.</strong> Times and miles are approximate, without traffic. Allow extra time for rush hour, game-day traffic, parking and the walk to your gate.</p>
      </div>
      <AwayBallparks parks={parks} />
      <div className="away-sources">
        <SourceRefs ids={["statsapi-venues-2027", "osrm", "osm"]} />
        <Link href="/sources#away-ballparks">Ballpark facts & map credits</Link>
      </div>
    </div>
  );
}
