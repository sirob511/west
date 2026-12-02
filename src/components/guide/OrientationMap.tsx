import Image from "next/image";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MapHotspots } from "./MapHotspots";

export type OrientationLandmark = {
  number: number;
  label: string;
  description: string;
  href?: string;
  linkLabel?: string;
  x: number;
  y: number;
};

const defaultLandmarks: OrientationLandmark[] = [
  { number: 1, label: "Fields 3–6", description: "Public workout fields at the west end of the complex. Check the daily schedule and follow posted access signs.", href: "/watch-practice", linkLabel: "Practice times & access", x: 15.5, y: 57 },
  { number: 2, label: "Main practice fields", description: "Across Clark Street from Sloan Park. Public viewing depends on the day’s access; the performance center building is private.", href: "/autographs", linkLabel: "Autograph locations", x: 34.5, y: 44 },
  { number: 3, label: "Sloan Park", description: "2330 W. Rio Salado Parkway. Gates open 90 minutes before first pitch under the 2026 rules. Mobile tickets; cashless payment.", href: "/sloan-park", linkLabel: "Seats, gates & what to bring", x: 47, y: 55 },
  { number: 4, label: "Nearby hotels", description: "Courtyard Mesa and Sheraton Mesa are next to the ballpark, with a short walk to games and practice.", href: "/where-to-stay", linkLabel: "Compare the two hotels", x: 63, y: 52 },
  { number: 5, label: "Riverview Park", description: "Lake paths, a shaded playground and a seasonal splash pad beside the ballpark. Check splash-pad hours and closures before visiting.", href: "/beyond-baseball", linkLabel: "Park details", x: 80, y: 55 },
];

/** Street-labeled static illustration with small, in-place information controls. */
export function OrientationMap({
  compact = false,
  practice = false,
  landmarks = defaultLandmarks,
  caption = "Follow posted public access",
  headingLevel = 2,
}: {
  compact?: boolean;
  practice?: boolean;
  landmarks?: readonly OrientationLandmark[];
  caption?: string;
  headingLevel?: 2 | 3;
}) {
  const visibleLandmarks = practice ? landmarks.filter((place) => place.number <= 3) : landmarks;
  return (
    <figure className={`orientation-map ${compact ? "orientation-compact" : ""} ${practice ? "orientation-practice" : ""}`}>
      <MapHotspots landmarks={visibleLandmarks} headingLevel={headingLevel}>
        <Image src="/illustrations/sloan-neighborhood-watercolor.webp" alt="Watercolor plan: the four west practice fields and two main practice fields are west of Sloan Park; the hotels and Riverview Lake are east. Rio Salado Parkway runs along the south edge." width={2064} height={762} sizes="(max-width: 760px) 100vw, 900px" loading={compact ? "lazy" : "eager"} />
        <span className="map-north" aria-label="North is up">N ↑</span>
        <span className="map-road map-road-clark">Clark St.</span>
        <span className="map-road map-road-rio">Rio Salado Parkway</span>
        <span className="map-road map-road-cubs">Cubs Way</span>
        <span className="map-road map-road-riverview">Riverview</span>
        <span className="map-road map-road-dobson">Dobson Rd.</span>
        <span className="map-road map-road-loop">Loop 202</span>
      </MapHotspots>
      <figcaption>{caption} · <ExternalLink compact href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</ExternalLink></figcaption>
    </figure>
  );
}
