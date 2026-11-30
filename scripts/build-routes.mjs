// Computes route-based distance estimates and writes src/data/routes.json:
//  - walking: shortest path on the OpenStreetMap street/footpath network from Sloan Park
//    (south side, near the First Base Gate) to each place in src/data/places.json
//  - driving: estimates from the public OSRM demo router (no traffic) from Sloan Park to
//    the airports and every Cactus League ballpark.
// Usage: node scripts/build-routes.mjs [--no-drive]
import { readFile, writeFile } from "node:fs/promises";

const osm = JSON.parse(await readFile("data-raw/osm-wrigleyville-west.json", "utf8"));
const places = JSON.parse(await readFile("src/data/places.json", "utf8"));

// Approximate point outside the ballpark's south (First Base) gate area.
const ORIGIN = { lat: 33.4302, lng: -111.8815 };

const R = 6371000;
const hav = (a, b) => {
  const dLat = ((b.lat - a.lat) * Math.PI) / 180, dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
};

// Build a walk graph. Ways tagged with `out geom` share coordinates at junctions, so we
// key nodes by rounded coordinates.
const WALKABLE = /^(primary|secondary|tertiary|residential|unclassified|service|footway|path|cycleway|pedestrian|living_street|steps)$/;
const key = (p) => `${p.lat.toFixed(7)},${p.lon.toFixed(7)}`;
const nodes = new Map(); // key -> {lat,lng}
const adj = new Map(); // key -> [[key, dist]]
for (const e of osm.elements) {
  const h = e.tags?.highway;
  if (!h || !WALKABLE.test(h) || !e.geometry || e.tags.foot === "no" || e.tags.access === "private") continue;
  for (let i = 1; i < e.geometry.length; i++) {
    const a = e.geometry[i - 1], b = e.geometry[i];
    const ka = key(a), kb = key(b);
    nodes.set(ka, { lat: a.lat, lng: a.lon });
    nodes.set(kb, { lat: b.lat, lng: b.lon });
    const d = hav({ lat: a.lat, lng: a.lon }, { lat: b.lat, lng: b.lon });
    (adj.get(ka) || adj.set(ka, []).get(ka)).push([kb, d]);
    (adj.get(kb) || adj.set(kb, []).get(kb)).push([ka, d]);
  }
}
const nearest = (p) => {
  let best = null, bd = Infinity;
  for (const [k, n] of nodes) { const d = hav(p, n); if (d < bd) { bd = d; best = k; } }
  return [best, bd];
};

// Dijkstra (binary heap).
function dijkstra(src) {
  const dist = new Map([[src, 0]]);
  const heap = [[0, src]];
  const push = (x) => { heap.push(x); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  while (heap.length) {
    const [d, k] = pop();
    if (d > (dist.get(k) ?? Infinity)) continue;
    for (const [n, w] of adj.get(k) || []) {
      const nd = d + w;
      if (nd < (dist.get(n) ?? Infinity)) { dist.set(n, nd); push([nd, n]); }
    }
  }
  return dist;
}

const [srcKey, srcSnap] = nearest(ORIGIN);
const dist = dijkstra(srcKey);
const walking = {};
for (const p of places) {
  if (p.id === "sloan-park") continue;
  const [k, snap] = nearest({ lat: p.lat, lng: p.lng });
  const meters = (dist.get(k) ?? NaN) + snap + srcSnap;
  if (!Number.isFinite(meters)) continue;
  const miles = meters / 1609.34;
  // 3 mph walking pace, rounded up to the nearest 5 minutes.
  const minutes = Math.max(5, Math.ceil((miles / 3) * 60 / 5) * 5);
  walking[p.id] = { meters: Math.round(meters), miles: Math.round(miles * 10) / 10, minutes };
}

// Driving estimates.
const SLOAN = { lat: 33.43081, lng: -111.882 }; // MLB venue coordinate for Sloan Park
const destinations = [
  { id: "phx", name: "Phoenix Sky Harbor International Airport (PHX)", lat: 33.4343, lng: -112.0116 },
  { id: "aza", name: "Phoenix–Mesa Gateway Airport (AZA)", lat: 33.3078, lng: -111.6703 },
];
const teams = JSON.parse(await readFile("data-raw/statsapi-teams-2027.json", "utf8")).teams;
const parks = new Map();
for (const t of teams) {
  if (t.springLeague?.name !== "Cactus League") continue;
  const v = t.springVenue, c = v.location?.defaultCoordinates;
  if (!parks.has(v.id)) parks.set(v.id, { id: `venue-${v.id}`, name: v.name, city: v.location?.city, lat: c.latitude, lng: c.longitude, teams: [] });
  parks.get(v.id).teams.push(t.name);
}
const driving = {};
if (!process.argv.includes("--no-drive")) {
  for (const d of [...destinations, ...parks.values()]) {
    if (d.name === "Sloan Park") continue;
    const url = `https://router.project-osrm.org/route/v1/driving/${SLOAN.lng},${SLOAN.lat};${d.lng},${d.lat}?overview=false`;
    const r = await fetch(url, { headers: { "user-agent": "wrigleyvillewest-build/1.0" } });
    const j = await r.json();
    if (j.code !== "Ok") { console.warn("OSRM failed for", d.name); continue; }
    driving[d.id] = {
      name: d.name,
      miles: Math.round((j.routes[0].distance / 1609.34) * 1) ,
      minutes: Math.round(j.routes[0].duration / 60 / 5) * 5 || 5,
    };
    await new Promise((res) => setTimeout(res, 1100)); // be polite to the demo server
  }
}
const cactusParks = [...parks.values()].map(({ id, name, city, lat, lng, teams }) => ({ id, name, city, lat, lng, teams }));

await writeFile(
  "src/data/routes.json",
  JSON.stringify(
    {
      generated: new Date().toISOString().slice(0, 10),
      walkingMethod: "Shortest path on OpenStreetMap streets and footpaths from the south side of Sloan Park, at 3 mph, rounded up to 5 minutes.",
      drivingMethod: "OSRM routing on OpenStreetMap roads from Sloan Park, without traffic. Game days and rush hour will be slower.",
      walking,
      driving,
      cactusParks,
    },
    null,
    2,
  ) + "\n",
);
console.log(walking, driving);
