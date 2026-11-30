// Turns the raw OpenStreetMap extract into the illustrated base map used by the
// neighborhood explorer: public/maps/wrigleyville-west-base.svg
// and the projection frame in src/data/map-frame.json.
//
// Geometry: © OpenStreetMap contributors, ODbL. The rendered map is a "Produced Work"
// under the ODbL and must carry the attribution "© OpenStreetMap contributors".
//
// Run: node scripts/build-map.mjs            (neighborhood map)
//      node scripts/build-map.mjs ballpark   (zoomed Sloan Park plan)
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { BBOX as MAIN_BBOX } from "./bbox.mjs";

const FRAMES = {
  main: { bbox: MAIN_BBOX, out: "wrigleyville-west-base", frame: "map-frame", title: "Illustrated map of Wrigleyville West, Mesa, Arizona" },
  ballpark: {
    bbox: { south: 33.4292, west: -111.8852, north: 33.4337, east: -111.8776 },
    out: "sloan-park-plan",
    frame: "ballpark-frame",
    title: "Plan of Sloan Park and the nearby practice fields",
  },
};
const FRAME = FRAMES[process.argv[2] || "main"];
const BBOX = FRAME.bbox;

const raw = JSON.parse(await readFile("data-raw/osm-wrigleyville-west.json", "utf8"));

const W = 1600;
const midLat = (BBOX.north + BBOX.south) / 2;
const kx = Math.cos((midLat * Math.PI) / 180);
const spanX = (BBOX.east - BBOX.west) * kx;
const spanY = BBOX.north - BBOX.south;
const H = Math.round((W * spanY) / spanX);

const px = (lon) => ((lon - BBOX.west) * kx * W) / spanX;
const py = (lat) => ((BBOX.north - lat) * H) / spanY;

// Douglas–Peucker simplification (in pixel space).
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let max = 0, idx = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
    for (let i = a + 1; i < b; i++) {
      // Closed rings start and end on the same point: fall back to point distance.
      const d = len === 0
        ? Math.hypot(pts[i][0] - ax, pts[i][1] - ay)
        : Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / len;
      if (d > max) { max = d; idx = i; }
    }
    if (max > tol && idx > 0) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

const f = (n) => Math.round(n * 10) / 10;
function pathOf(geom, closed, tol = 0.6) {
  const pts = simplify(geom.map((g) => [px(g.lon), py(g.lat)]), tol);
  if (pts.length < 2) return "";
  return "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + (closed ? "Z" : "");
}
function area(geom) {
  let s = 0;
  for (let i = 0, j = geom.length - 1; i < geom.length; j = i++) {
    s += (px(geom[j].lon) + px(geom[i].lon)) * (py(geom[j].lat) - py(geom[i].lat));
  }
  return Math.abs(s / 2);
}
function relationPaths(rel) {
  return (rel.members || [])
    .filter((m) => m.type === "way" && m.geometry)
    .map((m) => pathOf(m.geometry, true))
    .join("");
}

const layers = {
  river: [], water: [], park: [], pitch: [], stadium: [], parking: [], retail: [],
  buildings: [], bigBuildings: [], motorway: [], link: [], major: [], minor: [], service: [], foot: [],
};
const roadNames = {};

// Skip features entirely outside this frame (keeps the zoomed plan small).
const outside = (e) =>
  e.bounds &&
  (e.bounds.maxlat < BBOX.south || e.bounds.minlat > BBOX.north || e.bounds.maxlon < BBOX.west || e.bounds.minlon > BBOX.east);

for (const e of raw.elements) {
  if (outside(e)) continue;
  const t = e.tags || {};
  if (e.type === "relation") {
    if (t.natural === "water") layers.water.push(relationPaths(e));
    else if (t.leisure === "park") layers.park.push(relationPaths(e));
    continue;
  }
  if (!e.geometry) continue;
  const g = e.geometry;
  const closed = g.length > 3 && g[0].lat === g[g.length - 1].lat && g[0].lon === g[g.length - 1].lon;
  if (t.waterway === "river") layers.river.push(pathOf(g, false, 1.5));
  else if (t.natural === "water") layers.water.push(pathOf(g, true));
  else if (t.leisure === "stadium") layers.stadium.push(pathOf(g, true));
  else if (t.leisure === "pitch") layers.pitch.push(pathOf(g, true));
  else if (t.leisure === "park" || t.leisure === "playground" || t.landuse === "grass" || t.landuse === "recreation_ground")
    layers.park.push(pathOf(g, true));
  else if (t.leisure === "sports_centre") layers.park.push(pathOf(g, true));
  else if (t.amenity === "parking" && closed) layers.parking.push(pathOf(g, true));
  else if ((t.landuse === "retail" || t.landuse === "commercial") && closed) layers.retail.push(pathOf(g, true));
  else if (t.building && closed) {
    const a = area(g);
    if (a < 6) continue;
    (a > 900 ? layers.bigBuildings : layers.buildings).push(pathOf(g, true, 0.4));
  } else if (t.highway) {
    const h = t.highway;
    const d = pathOf(g, false, 0.8);
    if (h === "motorway") layers.motorway.push(d);
    else if (h === "motorway_link") layers.link.push(d);
    else if (h === "trunk" || h === "primary" || h === "secondary") layers.major.push(d);
    else if (h === "tertiary" || h === "residential" || h === "unclassified") layers.minor.push(d);
    else if (h === "service") { if (t.service !== "parking_aisle") layers.service.push(d); }
    else layers.foot.push(d);
    if (t.name && ["motorway", "secondary", "tertiary", "residential", "unclassified"].includes(h)) {
      const key = t.ref ? `${t.name}|${t.ref}` : t.name;
      (roadNames[key] ||= []).push(g);
    }
  }
}

// Street labels: put each named road's label at the midpoint of its longest straight-ish way.
function labelFor(name, ways, size, cls) {
  let best = null, bestLen = 0;
  for (const g of ways) {
    const pts = g.map((p) => [px(p.lon), py(p.lat)]);
    // Skip ways that are mostly outside the frame.
    let len = 0;
    for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    const inside = pts.filter(([x, y]) => x > 60 && x < W - 60 && y > 40 && y < H - 40).length / pts.length;
    if (inside > 0.6 && len > bestLen) { bestLen = len; best = pts; }
  }
  if (!best || bestLen < name.length * size * 0.62) return "";
  // Find the point at half length.
  let target = bestLen / 2, acc = 0;
  for (let i = 1; i < best.length; i++) {
    const seg = Math.hypot(best[i][0] - best[i - 1][0], best[i][1] - best[i - 1][1]);
    if (acc + seg >= target) {
      const r = (target - acc) / seg;
      const x = best[i - 1][0] + r * (best[i][0] - best[i - 1][0]);
      const y = best[i - 1][1] + r * (best[i][1] - best[i - 1][1]);
      let ang = (Math.atan2(best[i][1] - best[i - 1][1], best[i][0] - best[i - 1][0]) * 180) / Math.PI;
      if (ang > 90) ang -= 180;
      if (ang < -90) ang += 180;
      return `<text class="${cls}" x="${f(x)}" y="${f(y)}" transform="rotate(${f(ang)} ${f(x)} ${f(y)})" dy="0.35em" text-anchor="middle">${name}</text>`;
    }
    acc += seg;
  }
  return "";
}

const pretty = (n) =>
  n.replace(/^(North|South|East|West) /, "").replace(/ Parkway$/, " Pkwy").replace(/ Road$/, " Rd").replace(/ Drive$/, " Dr");
const labels = [];
const placed = new Set();
for (const [key, ways] of Object.entries(roadNames)) {
  const [name, ref] = key.split("|");
  if (ref) {
    const short = ref.includes("202") ? "Loop 202 · Red Mountain Fwy" : ref.includes("101") ? "Loop 101" : null;
    if (short && !placed.has(short)) { labels.push(labelFor(short, ways, 15, "lbl-fwy")); placed.add(short); }
    continue;
  }
  const p = pretty(name);
  if (placed.has(p)) continue;
  const isMajor = /Rio Salado|Dobson/.test(name);
  const isMinor = /Cubs Way|Riverview|Bass Pro|Clark|Center/.test(name);
  if (!isMajor && !isMinor) continue;
  // Merge all ways sharing a pretty name.
  const merged = Object.entries(roadNames).filter(([k]) => pretty(k.split("|")[0]) === p).flatMap(([, w]) => w);
  const lbl = labelFor(p.toUpperCase(), merged, isMajor ? 14 : 11, isMajor ? "lbl-major" : "lbl-minor");
  if (lbl) { labels.push(lbl); placed.add(p); }
}

const join = (arr) => arr.filter(Boolean).join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
<title id="t">${FRAME.title}</title>
<desc id="d">Streets, parks, water and buildings around Sloan Park, Riverview Park and Mesa Riverview, drawn from OpenStreetMap data. © OpenStreetMap contributors.</desc>
<defs>
<pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#d9c49a" opacity=".55"/></pattern>
<pattern id="sand" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="#c9a870" opacity=".6"/><circle cx="8" cy="7" r=".8" fill="#c9a870" opacity=".5"/></pattern>
<pattern id="mow" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="6" height="12" fill="#8fb27a"/><rect x="6" width="6" height="12" fill="#86aa71"/></pattern>
<pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#d8c8a6" stroke-width="2"/></pattern>
</defs>
<style>
.lbl-major{font:700 14px/1 'Barlow Condensed',Arial Narrow,sans-serif;letter-spacing:.18em;fill:#7a3a24;paint-order:stroke;stroke:#f6ecd6;stroke-width:4px}
.lbl-minor{font:600 11px/1 'Barlow Condensed',Arial Narrow,sans-serif;letter-spacing:.14em;fill:#6b5a45;paint-order:stroke;stroke:#f6ecd6;stroke-width:3.5px}
.lbl-fwy{font:700 15px/1 'Barlow Condensed',Arial Narrow,sans-serif;letter-spacing:.16em;fill:#f6ecd6;paint-order:stroke;stroke:#8e4a36;stroke-width:5px}
.lbl-area{font:italic 600 20px/1 Fraunces,Georgia,serif;fill:#2d5873;opacity:.85;letter-spacing:.06em}
</style>
<rect width="${W}" height="${H}" fill="#f6ecd6"/>
<rect width="${W}" height="${H}" fill="url(#dots)"/>
<g fill="#efe0bf">${join(layers.retail.map((d) => `<path d="${d}"/>`))}</g>
<g stroke="#e4cf9e" stroke-width="70" stroke-linecap="round" stroke-linejoin="round" fill="none">${join(layers.river.map((d) => `<path d="${d}"/>`))}</g>
<g stroke="url(#sand)" stroke-width="70" stroke-linecap="round" stroke-linejoin="round" fill="none">${join(layers.river.map((d) => `<path d="${d}"/>`))}</g>
<g fill="#e9dcc0" stroke="#d6c39b" stroke-width="1">${join(layers.parking.map((d) => `<path d="${d}"/>`))}</g>
<g fill="#b9cf9c" stroke="#8fae78" stroke-width="1.2">${join(layers.park.map((d) => `<path d="${d}"/>`))}</g>
<g fill="url(#mow)" stroke="#f6ecd6" stroke-width="2">${join(layers.pitch.map((d) => `<path d="${d}"/>`))}</g>
<g fill="#7fb6c9" stroke="#4f8ca3" stroke-width="1.5">${join(layers.water.map((d) => `<path d="${d}"/>`))}</g>
<g fill="none" stroke="#c96f4f" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round">${join(layers.stadium.map((d) => `<path d="${d}"/>`))}</g>
<g fill="none" stroke="#fffaf0" stroke-width="3">${join(layers.service.map((d) => `<path d="${d}"/>`))}</g>
<g fill="none" stroke="#c7a77a" stroke-width="1.3" stroke-dasharray="3 3" opacity=".8">${join(layers.foot.map((d) => `<path d="${d}"/>`))}</g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#e3cfa6" stroke-width="9">${join(layers.minor.map((d) => `<path d="${d}"/>`))}</g>
<g stroke="#fffaf0" stroke-width="6">${join(layers.minor.map((d) => `<path d="${d}"/>`))}</g>
<g stroke="#b7563a" stroke-width="15">${join(layers.major.map((d) => `<path d="${d}"/>`))}</g>
<g stroke="#f3c98b" stroke-width="10.5">${join(layers.major.map((d) => `<path d="${d}"/>`))}</g>
<g stroke="#8e4a36" stroke-width="7">${join(layers.link.map((d) => `<path d="${d}"/>`))}</g>
<g stroke="#e48f6a" stroke-width="4">${join(layers.link.map((d) => `<path d="${d}"/>`))}</g>
<g stroke="#8e4a36" stroke-width="13">${join(layers.motorway.map((d) => `<path d="${d}"/>`))}</g>
<g stroke="#d9734f" stroke-width="8.5">${join(layers.motorway.map((d) => `<path d="${d}"/>`))}</g>
</g>
<g fill="#ecdcbc" stroke="#c9ad83" stroke-width=".6">${join(layers.buildings.map((d) => `<path d="${d}"/>`))}</g>
<g transform="translate(2.5 3)" fill="#c9a67b" opacity=".55">${join(layers.bigBuildings.map((d) => `<path d="${d}"/>`))}</g>
<g fill="#ecd3ad" stroke="#8d6b4a" stroke-width="1.2">${join(layers.bigBuildings.map((d) => `<path d="${d}"/>`))}</g>
<g>${join(labels)}</g>
</svg>`;

await mkdir("public/maps", { recursive: true });
await writeFile(`public/maps/${FRAME.out}.svg`, svg);
await mkdir("src/data", { recursive: true });
await writeFile(
  `src/data/${FRAME.frame}.json`,
  JSON.stringify({ bbox: BBOX, width: W, height: H, osmBase: raw.osm3s?.timestamp_osm_base ?? null }, null, 2) + "\n",
);
console.log(`Map ${W}x${H}, ${(svg.length / 1024).toFixed(0)} KB, labels: ${labels.filter(Boolean).length}`);
