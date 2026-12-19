import Image from "next/image";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { defaultLandmarks, type OrientationLandmark } from "@/data/guide-map";
import { MapHotspots } from "./MapHotspots";

export type { OrientationLandmark } from "@/data/guide-map";

/** The single street-labeled artwork shared by the activity explorer and guides. */
export function MapArtwork({ compact = false, linkAttribution = true }: { compact?: boolean; linkAttribution?: boolean }) {
  return <>
    <Image src="/illustrations/sloan-neighborhood-landmarks.webp" alt="Illustrated map with three-dimensional ballpark and hotel landmarks: four west practice fields and two main practice fields are west of Sloan Park; the hotels and Riverview Lake are east. Rio Salado Parkway runs along the south edge." width={2064} height={762} sizes="(max-width: 1000px) 100vw, 1200px" loading={compact ? "lazy" : "eager"} />
    <span className="map-north" aria-label="North is up">N ↑</span>
    <span className="map-road map-road-clark">Clark St.</span>
    <span className="map-road map-road-rio">Rio Salado Parkway</span>
    <span className="map-road map-road-cubs">Cubs Way</span>
    <span className="map-road map-road-riverview">Riverview</span>
    <span className="map-road map-road-dobson">Dobson Rd.</span>
    <span className="map-road map-road-loop">Loop 202</span>
    <span className="map-field-name map-field-one">Field 1</span>
    <span className="map-field-name map-field-two">Field 2</span>
    <span className="map-field-name map-field-three">Field 3</span>
    <span className="map-field-name map-field-four">Field 4</span>
    <span className="map-field-name map-field-five">Field 5</span>
    <span className="map-field-name map-field-six">Field 6</span>
    <span className="map-site-note map-site-staff">Staff only</span>
    <span className="map-site-note map-site-red">Red Lot</span>
    <span className="map-site-note map-site-blue">Blue Lot</span>
    <span className="map-site-note map-site-brown">Brown Lot</span>
    <span className="map-attribution">{linkAttribution ? <ExternalLink compact href="https://www.openstreetmap.org/copyright">© OpenStreetMap</ExternalLink> : <a className="map-attribution-icon" href="/sources#osm" aria-label="Map credits: OpenStreetMap" title="Map credits">i</a>}</span>
  </>;
}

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
        <MapArtwork compact={compact} />
      </MapHotspots>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
