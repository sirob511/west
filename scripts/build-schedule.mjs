// Builds src/data/schedule-2027.json from MLB's public schedule feed.
// Usage: node scripts/build-schedule.mjs [--fetch]
//   --fetch  re-download data-raw/statsapi-cubs-2027-spring.json first.
//
// The feed is factual schedule data (dates, opponents, venues). Start times are kept,
// but flagged as provisional until the club announces them (see `timesStatus`).
import { readFile, writeFile, mkdir } from "node:fs/promises";

const RAW = "data-raw/statsapi-cubs-2027-spring.json";
const URL =
  "https://statsapi.mlb.com/api/v1/schedule?sportId=1&teamId=112&gameType=S,E&season=2027&hydrate=venue(location)";

const TEAMS_URL = "https://statsapi.mlb.com/api/v1/teams?sportId=1&season=2027&hydrate=springVenue(location),springLeague";

if (process.argv.includes("--fetch")) {
  await mkdir("data-raw", { recursive: true });
  for (const [url, file] of [[URL, RAW], [TEAMS_URL, "data-raw/statsapi-teams-2027.json"]]) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`MLB feed error ${res.status}`);
    await writeFile(file, await res.text());
  }
}

const raw = JSON.parse(await readFile(RAW, "utf8"));
const CUBS = 112;
const shortName = (n) =>
  n
    .replace("Chicago White Sox", "White Sox")
    .replace(/^(Arizona|Cincinnati|San Diego|Kansas City|Los Angeles|Colorado|Texas|Seattle|San Francisco|Milwaukee|Cleveland) /, "");

const games = [];
for (const day of raw.dates) {
  for (const g of day.games) {
    const home = g.teams.home.team, away = g.teams.away.team;
    const isHome = home.id === CUBS;
    const opp = isHome ? away : home;
    const tbd = Boolean(g.status?.startTimeTBD);
    // Arizona does not observe DST: local time = UTC-7 year round.
    const utc = new Date(g.gameDate);
    const local = new Date(utc.getTime() - 7 * 3600 * 1000);
    const hh = local.getUTCHours(), mm = local.getUTCMinutes();
    const time = tbd ? null : `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, "0")} ${hh < 12 ? "a.m." : "p.m."}`;
    games.push({
      id: String(g.gamePk),
      date: day.date,
      opponent: opp.name,
      opponentShort: shortName(opp.name),
      home: isHome,
      venue: g.venue.name,
      city: g.venue.location?.city ?? null,
      localTime: time,
      night: !tbd && hh >= 17,
    });
  }
}
// Mark days with two games (one home, one away) as split-squad days.
const counts = games.reduce((m, g) => ((m[g.date] = (m[g.date] || 0) + 1), m), {});
for (const g of games) g.splitSquad = counts[g.date] > 1;

const out = {
  season: 2027,
  team: "Chicago Cubs",
  source: "MLB schedule data (statsapi.mlb.com), cross-checked with the 2027 schedule announcement of Sept. 4, 2026",
  retrieved: new Date().toISOString().slice(0, 10),
  timesStatus: "provisional",
  games,
};
await writeFile("src/data/schedule-2027.json", JSON.stringify(out, null, 2) + "\n");
console.log(`${games.length} games, ${games.filter((g) => g.home).length} at home.`);
