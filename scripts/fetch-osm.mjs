// Fetches OpenStreetMap features around Wrigleyville West via the Overpass API
// and stores the raw response in data-raw/osm-wrigleyville-west.json.
//
// Data © OpenStreetMap contributors, available under the Open Database License (ODbL).
// https://www.openstreetmap.org/copyright
//
// Run: node scripts/fetch-osm.mjs   (then: node scripts/build-map.mjs)
import { writeFile, mkdir } from "node:fs/promises";

import { BBOX } from "./bbox.mjs";

const b = `${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east}`;
const query = `
[out:json][timeout:90];
(
  way["highway"~"^(motorway|motorway_link|trunk|primary|secondary|tertiary|residential|unclassified|service|footway|path|cycleway|pedestrian)$"](${b});
  way["leisure"~"^(park|pitch|stadium|sports_centre|playground)$"](${b});
  relation["leisure"~"^(park|stadium|sports_centre)$"](${b});
  way["natural"~"^(water|scrub|sand)$"](${b});
  relation["natural"="water"](${b});
  way["waterway"](${b});
  way["landuse"~"^(retail|commercial|grass|recreation_ground)$"](${b});
  way["amenity"="parking"](${b});
  way["building"](${b});
);
out geom tags;
`;

const res = await fetch("https://overpass-api.de/api/interpreter", {
  method: "POST",
  headers: {
    "content-type": "application/x-www-form-urlencoded",
    "user-agent": "wrigleyvillewest-map-build/1.0",
  },
  body: "data=" + encodeURIComponent(query),
});
if (!res.ok) throw new Error(`Overpass error ${res.status}`);
const json = await res.json();
await mkdir("data-raw", { recursive: true });
await writeFile("data-raw/osm-wrigleyville-west.json", JSON.stringify(json));
console.log(`Saved ${json.elements.length} elements (OSM base ${json.osm3s?.timestamp_osm_base}).`);
