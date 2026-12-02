import Image from "next/image";
import Link from "next/link";

export type OrientationLandmark = {
  number: number;
  label: string;
  href: string;
  x: number;
  y: number;
};

const defaultLandmarks: OrientationLandmark[] = [
  { number: 1, label: "Fields 3–6", href: "/watch-practice#west-fields", x: 15.5, y: 57 },
  { number: 2, label: "Main practice fields", href: "/watch-practice#main-fields", x: 34.5, y: 44 },
  { number: 3, label: "Sloan Park", href: "/sloan-park", x: 47, y: 55 },
  { number: 4, label: "Nearby hotels", href: "/where-to-stay", x: 63, y: 52 },
  { number: 5, label: "Riverview Park", href: "/beyond-baseball", x: 80, y: 55 },
];

/** A static orientation illustration. Positions follow the OSM reference crop,
 * not an invented route. The numbered text key also works on small screens. */
export function OrientationMap({
  compact = false,
  practice = false,
  landmarks = defaultLandmarks,
  caption = "Orientation map · Follow posted public access",
}: {
  compact?: boolean;
  practice?: boolean;
  landmarks?: readonly OrientationLandmark[];
  caption?: string;
}) {
  const visibleLandmarks = practice ? landmarks.filter((place) => place.number <= 3) : landmarks;
  return (
    <figure className={`orientation-map ${compact ? "orientation-compact" : ""} ${practice ? "orientation-practice" : ""}`}>
      <div className="orientation-picture">
        <Image src="/illustrations/sloan-neighborhood-watercolor.webp" alt="Watercolor plan: the four west practice fields and two main practice fields are west of Sloan Park; the hotels and Riverview Lake are east. Rio Salado Parkway runs along the south edge." width={2064} height={762} sizes="(max-width: 760px) 100vw, 1200px" loading={compact ? "lazy" : "eager"} />
        <span className="map-north" aria-label="North is up">N ↑</span>
        <span className="map-road map-road-clark">Clark St.</span>
        <span className="map-road map-road-rio">Rio Salado Parkway</span>
        <span className="map-road map-road-cubs">Cubs Way</span>
        <span className="map-road map-road-riverview">Riverview</span>
        <span className="map-road map-road-dobson">Dobson Rd.</span>
        <span className="map-road map-road-loop">Loop 202</span>
        {visibleLandmarks.map((p) => (
          <Link key={p.number} className={`map-landmark map-landmark-${p.number}`} href={p.href} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-label={`${p.number} ${p.label}`}>
            <span className="map-marker">{p.number}</span>{" "}<span className="map-label">{p.label}</span>
          </Link>
        ))}
      </div>
      <ol className="map-key" aria-label="Places on the map">
        {visibleLandmarks.map((p) => <li key={p.number}><Link href={p.href}><span>{p.number}</span>{p.label}</Link></li>)}
      </ol>
      <figcaption>{caption} · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a></figcaption>
    </figure>
  );
}
