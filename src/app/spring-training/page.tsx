import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { LaborNotice } from "@/components/schedule/Notices";
import { SourceRefs } from "@/components/ui/Sources";
import { cactusParks, driving } from "@/lib/places";
export const metadata = pageMetadata({
  title: "Cubs Spring Training in Mesa: Dates, Practice & Ballparks",
  description: "Cubs spring training at Sloan Park: 2027 games begin February 19, with the first home game February 20. Find the schedule, practice guide and latest lockout updates.",
  path: "/spring-training",
});
export default function SpringTrainingPage() {
  const parks = [...cactusParks].sort((a,b) => (driving[a.id]?.minutes ?? 0) - (driving[b.id]?.minutes ?? 0));
  return (
    <div className="guide-wrap field-guide">
      <header className="guide-opening"><p className="eyebrow">Cactus League · Mesa, Arizona</p><h1>Cubs spring training, explained.</h1><p>The Cubs spend spring in Mesa. Home games are at Sloan Park; the practice fields are just west of the ballpark.</p></header>
      <section className="spring-start"><h2>When does spring training start in 2027?</h2><p>Games are scheduled to begin <strong>Friday, February 19</strong>. The Cubs open at the Athletics, then play their <strong>first home game on February 20 against the Reds</strong>.</p><Link href="/spring-training/2027" className="text-link">The complete 2027 Cubs schedule</Link></section>
      <LaborNotice className="mt-6" />
      <div className="guide-reading-list">
        <Link id="practices" href="/watch-practice"><span>Can you watch practice?</span><strong>Yes. Here’s where to go.</strong></Link>
        <Link id="autographs" href="/autographs"><span>Hoping for an autograph?</span><strong>Where fans look & what to bring.</strong></Link>
        <Link href="/sloan-park"><span>Your first game at Sloan Park?</span><strong>Seats, shade & the essentials.</strong></Link>
      </div>
      <section id="cactus-league" className="guide-details"><details><summary>Other Cactus League ballparks & driving estimates</summary><div className="league-grid">{parks.map(p => <article key={p.id}><span>{p.name === "Sloan Park" ? "Cubs home games" : driving[p.id] ? `About ${driving[p.id].minutes} min drive` : p.city}</span><h3>{p.name}</h3><p>{p.city} · {p.teams.join(", ")}</p></article>)}</div><p>Estimated driving times from Sloan Park without traffic. Allow extra time on game days. Check tickets with the home club.</p><SourceRefs ids={["statsapi-venues-2027", "osrm", "osm"]} /></details></section>
      <SourceRefs ids={["mlb-2027-spring-release", "statsapi-2027"]} className="mt-6" />
    </div>
  );
}
