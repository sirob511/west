import frame from "@/data/ballpark-frame.json";
import { gates } from "@/data/sloan-park";

const { bbox, width, height } = frame;
const at = (lat: number, lng: number) => ({
  left: `${((lng - bbox.west) / (bbox.east - bbox.west)) * 100}%`,
  top: `${((bbox.north - lat) / (bbox.north - bbox.south)) * 100}%`,
});

// Gate markers sit on the side of the ballpark the club lists for each gate. The exact
// gate positions are not published as coordinates, so these are approximate.
const gatePos: Record<string, { lat: number; lng: number }> = {
  "Home Plate Gate": { lat: 33.43025, lng: -111.88262 },
  "First Base Gate": { lat: 33.43012, lng: -111.88145 },
  "Right Field Gate": { lat: 33.43075, lng: -111.88035 },
  "Center Field Gate": { lat: 33.4325, lng: -111.8815 },
};

const labels = [
  { text: "Sloan Park", lat: 33.43165, lng: -111.88165, big: true },
  { text: "Main practice fields", lat: 33.4333, lng: -111.88395 },
  { text: "Sheraton", lat: 33.4319, lng: -111.87855 },
  { text: "Courtyard", lat: 33.4306, lng: -111.8788 },
  { text: "Rio Salado Pkwy", lat: 33.42945, lng: -111.8806 },
  { text: "← To west fields 3–6", lat: 33.4302, lng: -111.8838 },
];

export function SloanParkPlan() {
  return (
    <figure>
      <div className="ticket relative overflow-hidden" style={{ aspectRatio: `${width} / ${height}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static vector plan */}
        <img src="/maps/sloan-park-plan.svg" alt="" width={width} height={height} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full" />
        {labels.map((l) => (
          <span
            key={l.text}
            className={`display pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap italic ${
              l.big ? "text-xl font-semibold text-paper sm:text-3xl" : "text-xs text-navy sm:text-base"
            }`}
            style={{ ...at(l.lat, l.lng), textShadow: l.big ? "0 1px 3px #22252b" : "0 0 3px #f6ecd6, 0 0 6px #f6ecd6" }}
            aria-hidden
          >
            {l.text}
          </span>
        ))}
        {gates.map((g, i) => (
          <span
            key={g.name}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1"
            style={at(gatePos[g.name].lat, gatePos[g.name].lng)}
            aria-hidden
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-ink bg-sunset font-[family-name:var(--font-condensed)] text-xs font-bold text-ink sm:h-7 sm:w-7 sm:text-sm">
              {String.fromCharCode(65 + i)}
            </span>
          </span>
        ))}
        <div className="absolute right-2 top-2 flex flex-col items-center rounded-full border-2 border-ink bg-paper/90 px-1.5 py-1" aria-hidden>
          <span className="label text-[0.6rem] leading-none">N</span>
          <svg viewBox="0 0 10 16" className="h-3 w-2">
            <path d="M5 0 L9 16 L5 12 L1 16 Z" fill="#8e2f24" />
          </svg>
        </div>
      </div>
      <figcaption className="mt-4">
        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {gates.map((g, i) => (
            <li key={g.name} className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-sunset font-[family-name:var(--font-condensed)] text-xs font-bold">
                {String.fromCharCode(65 + i)}
              </span>
              <span>
                <strong className="font-semibold">{g.name}</strong> <span className="text-ink-soft">({g.side.toLowerCase()} side)</span>
                <span className="block text-sm text-ink-soft">{g.note}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-ink-soft">
          Plan drawn from OpenStreetMap data (© OpenStreetMap contributors), north up. Gate markers show which side of the ballpark each gate is on, based on
          the club&rsquo;s 2026 guide; exact positions are approximate. This is not an official seating chart.
        </p>
      </figcaption>
    </figure>
  );
}
