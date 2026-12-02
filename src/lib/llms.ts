import { springStatus } from "@/data/spring-status";
import { experiences } from "@/data/experiences";
import { site, nav } from "@/data/site";
import { games, homeGames, keyDates, longDate } from "@/data/schedule";
import { mapPlaces, driving } from "@/lib/places";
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
    `- [Home](${abs("/")}): illustrated guide to Cubs baseball, practice and the neighborhood`,
    ...experiences.map(e => `- [${e.title}](${abs(e.href)}): ${e.description}`),
    ...nav.map((n) => `- [${n.label}](${abs(n.href)})`),
    `- [2027 Spring Training Schedule](${abs("/spring-training/2027")}): all ${games.length} games, Arizona times`,
    `- [Away-game ballparks](${abs("/spring-training")}): nine Cactus League destinations, teams, locations and approximate drive times from Sloan Park without traffic`,
    `- [2027 spring training status and lockout updates](${abs(springStatus.path)}): checked ${springStatus.checkedLabel}`,
    `- [Do I need a rental car?](${abs("/do-you-need-a-car")}): airport rides, walkable hotels and parking budget`,
    `- [Spring training with a dog](${abs("/spring-training-with-a-dog")}): hotel policies, Sloan Park restrictions and walks`,
    `- [Sources](${abs("/sources")}): every source with verification dates`,
    `- [About](${abs("/about")}): independence and editorial standards`,
    "",
    "## Optional",
    "",
    `- [Full plain-text fact sheet](${abs("/llms-full.txt")})`,
    "",
  ].join("\n");
}

export function llmsFull() {
  const L: string[] = [llmsSummary(), "", "# Fact sheet", "", `Last reviewed: ${site.lastReviewed}. Policies are from the ${POLICY_SEASON} season unless noted.`, ""];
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
  L.push("", "## Places (walking time from Sloan Park)", "");
  for (const p of mapPlaces) L.push(`- ${p.name} (${p.address})${p.walk ? `: about ${p.walk.minutes} min / ${p.walk.miles} mi on foot` : ""}. ${p.summary}`);
  L.push("", "## Distances by car (no traffic, estimates)", "");
  for (const d of Object.values(driving)) L.push(`- ${d.name}: about ${d.miles} mi, ${d.minutes} min`);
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
