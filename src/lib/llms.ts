import { springStatus } from "@/data/spring-status";
import { awayBallparkDetails } from "@/data/away-ballparks";
import { guidePages } from "@/data/guide-pages";
import { hotels, hotelRoutesChecked, hotelWalkDestination, hotelWalkingMethod } from "@/data/hotels";
import { visitorQuestions } from "@/data/visitor-questions";
import { site } from "@/data/site";
import { games, homeGames, keyDates, longDate } from "@/data/schedule";
import { cactusParks, mapPlaces, driving, drivingMethod, walkingMethod } from "@/lib/places";
import { policies, POLICY_SEASON, seatingAreas } from "@/data/sloan-park";
import { history } from "@/data/history";
import { sources } from "@/data/sources";

const abs = (p: string) => `${site.url}${p}`;

export function llmsSummary() {
  return [
    "# Wrigleyville West",
    "",
    `> ${site.description}`,
    "",
    `${site.disclosure}`,
    "",
    "Wrigleyville West is the neighborhood around Sloan Park (2330 W. Rio Salado Pkwy., Mesa, AZ 85201), the Chicago Cubs' spring training ballpark since 2014. The name comes from a 2010 Cubs proposal for a Chicago-themed district; that district was not built as pitched, and today the name is carried by two adjacent hotels and used for the area generally.",
    "",
    "## Guide pages",
    "",
    ...guidePages.map((page) => `- [${page.title}](${abs(page.path)}): ${page.description}`),
    "",
    "## Time-sensitive guidance",
    "",
    `Spring training status checked ${springStatus.checkedLabel}: ${springStatus.summary}`,
    `Sloan Park policies reflect the ${POLICY_SEASON} season unless noted. The full fact sheet preserves source verification dates; a page update does not mean every underlying policy has been reverified.`,
    "",
    "## Optional",
    "",
    `- [Full plain-text fact sheet](${abs("/llms-full.txt")})`,
    "",
  ].join("\n");
}

export function llmsFull() {
  const L: string[] = [llmsSummary(), "", "# Fact sheet", ""];
  L.push("## Visitor essentials", "", `Full guide: ${abs("/plan-your-visit")}`, "");
  for (const question of visitorQuestions) {
    L.push(
      `### ${question.title}`,
      "",
      `${question.lead} ${question.answer}`,
      "",
      `${question.linkLabel}: ${abs(question.href)}`,
      "",
    );
  }
  L.push("## 2027 Cubs spring training", "");
  for (const k of keyDates) L.push(`- ${k.label}: ${longDate(k.date)}, 2027. ${k.detail}.`);
  L.push(
    `- ${games.length} games, ${homeGames.length} at Sloan Park. Start times are provisional until confirmed by the club; all times Arizona (MST, UTC-7).`,
    `- Status checked ${springStatus.checkedLabel}: ${springStatus.summary} Updates: ${abs(springStatus.path)}`,
    "",
    "| Date | Opponent | Home/Away | Ballpark | Time (AZ) |",
    "|---|---|---|---|---|",
  );
  for (const g of games) L.push(`| ${g.date} | ${g.opponent} | ${g.home ? "Home" : "Away"} | ${g.venue}, ${g.city} | ${g.localTime ?? "TBA"} |`);
  L.push(
    "",
    "## Hotels within walking distance of Sloan Park",
    "",
    `Full illustrated guide: ${abs("/where-to-stay")}`,
    "",
    "Courtyard Mesa and Sheraton Mesa at Wrigleyville West are the closest choices, about five minutes on foot. The guide also includes five hotels about 25–30 minutes away, with map-edge arrows showing the hotels outside the neighborhood illustration.",
    `All hotel walks end at ${hotelWalkDestination.name}.`,
    hotelWalkingMethod,
    `Pedestrian routes checked ${hotelRoutesChecked}. These are approximate walking times, not guarantees for every walking pace or street-crossing delay.`,
    "",
  );
  for (const hotel of hotels) {
    L.push(
      `### ${hotel.name}`,
      "",
      `- Address: ${hotel.address}.`,
      `- Walk to Sloan Park: about ${hotel.walk.minutes} minutes / ${hotel.walk.miles} miles.`,
      `- Hotel facts: ${hotel.summary}`,
      `- Route: ${hotel.walkNote}`,
      `- Hotel website: ${hotel.href}`,
      `- Guide entry: ${abs(`/where-to-stay#hotel-${hotel.id}`)}`,
      "",
    );
  }
  L.push("## Other places (walking time from Sloan Park)", "", walkingMethod, "");
  for (const p of mapPlaces.filter((place) => place.category !== "hotel")) L.push(`- ${p.name} (${p.address})${p.walk ? `: about ${p.walk.minutes} min / ${p.walk.miles} mi on foot` : ""}. ${p.summary}`);
  L.push("", "## Airports (estimated driving distance from Sloan Park)", "", drivingMethod, "");
  for (const id of ["phx", "aza"]) {
    const route = driving[id];
    L.push(`- ${route.name}: about ${route.minutes} minutes / ${route.miles} miles. Allow additional time for airport baggage, pickup and traffic.`);
  }
  L.push(
    "",
    "## Away-game ballparks from Sloan Park",
    "",
    `Full illustrated guide: ${abs("/spring-training")}`,
    "",
    "Every drive starts at Sloan Park, 2330 W. Rio Salado Pkwy., Mesa, AZ 85201. The nine destinations below are ordered by estimated drive time.",
    drivingMethod,
    "Times and miles are approximate. Estimates exclude live traffic, parking queues, finding a space, walking to the gate and entry screening. These are routes between ballpark areas, not to a guaranteed parking entrance. Allow extra time for rush hour and game-day traffic.",
    "Minutes are rounded to the nearest five, with a five-minute minimum; miles are rounded to the nearest whole mile.",
    "",
  );
  const awayParks = cactusParks
    .filter((park) => park.id !== "venue-4629")
    .sort((a, b) => driving[a.id].minutes - driving[b.id].minutes);
  for (const park of awayParks) {
    const details = awayBallparkDetails[park.id];
    const route = driving[park.id];
    L.push(
      `### ${details.name}`,
      "",
      `- Teams: ${park.teams.join("; ")}.`,
      `- Location: ${park.city}. Street address: ${details.address}.`,
      `- From Sloan Park: about ${route.minutes} minutes / ${route.miles} miles by car, without traffic. Parking and gate access are additional.`,
      `- Quick fact: ${details.quickFact}`,
      `- Official ballpark website: ${details.officialUrl}`,
      `- Ballpark facts checked: ${details.checked}.`,
      ...details.sources.map((source) => `- Source: ${source.title}: ${source.url}. Supports: ${source.supports}`),
      "",
    );
  }
  L.push("Routing and team-data sources:", "");
  for (const source of sources.filter((source) => ["statsapi-venues-2027", "osrm", "osm"].includes(source.id))) {
    L.push(`- ${source.publisher}, "${source.title}": ${source.url} (checked ${source.checked}). ${source.supports}`);
  }
  L.push("", `## Sloan Park policies (${POLICY_SEASON})`, "");
  for (const p of policies) L.push(`- ${p.topic}: ${p.rule}`);
  L.push("", "## Seating areas and general shade guidance (from the club; shade is never guaranteed)", "");
  for (const s of seatingAreas) L.push(`- ${s.name}: ${s.shade}`);
  L.push("", "## History", "");
  for (const h of history) L.push(`- ${h.date ?? h.year}: ${h.title}. ${h.body}`);
  L.push("", "## Sources", "");
  for (const s of sources) L.push(`- ${s.publisher}, "${s.title}": ${s.url} (checked ${s.checked})`);
  return L.join("\n") + "\n";
}
