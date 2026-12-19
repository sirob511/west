import Image from "next/image";
import Link from "next/link";
import { MapHotspots } from "@/components/guide/MapHotspots";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { parkMapPlaces, type ParkMapView } from "@/data/ballpark-map";

// CSS crops the same geographic artwork for the three inside-the-park views.
// The wider before/after view includes the practice fields and hotel block.
export function SloanParkPlan({ view }: { view: ParkMapView }) {
  const wide = view === "beyond-game";
  const cropLeft = view === "layout" ? 10 : 22;
  const cropWidth = view === "layout" ? .68 : .56;
  const places = parkMapPlaces[view].map((place) => ({
    ...place,
    x: wide ? place.x : (place.x - cropLeft) / cropWidth,
    y: wide ? place.y : (place.y - 16) / .84,
  }));
  return (
    <figure className={`orientation-map sloan-map ${wide ? "sloan-map-wide" : ""}`} data-map-view={view}>
      <MapHotspots landmarks={places} headingLevel={3} legend={view === "seating" && (
        <div className="park-shade-key">
          <ul aria-label="Seating shade key">
            <li data-shade="shade">Most shade</li>
            <li data-shade="mixed">Shade varies</li>
            <li data-shade="sun">Sun exposed</li>
          </ul>
          <p>Shade varies by row and game time.</p>
        </div>
      )}>
        <div className="park-map-art">
          <Image src="/illustrations/sloan-park-orientation-watercolor.webp"
            alt="Watercolor map of Sloan Park, north up. The grandstand wraps the southwest infield; the lawn and rooftop are beyond the outfield. Clark Street is west, Sheffield Avenue east and Rio Salado Parkway south."
            width={1489} height={1056} sizes="(max-width: 760px) 180vw, 1000px" loading="eager" />
        </div>
        <span className="map-north" aria-label="North is up">N ↑</span>
        <span className="park-road park-road-clark">Clark St.</span>
        <span className="park-road park-road-sheffield">Sheffield Ave.</span>
        <span className="park-road park-road-cubs">Cubs Way</span>
        <span className="park-road park-road-rio">Rio Salado Parkway</span>
        {view === "layout" && <>
          <span className="park-lot park-lot-brown">Brown Lot</span>
          <span className="park-lot park-lot-blue">Blue Lot</span>
          <span className="park-lot park-lot-red">Red Lot</span>
        </>}
        {wide && <>
          <span className="park-field park-field-one">Field 1</span>
          <span className="park-field park-field-two">Field 2</span>
          <span className="park-staff"><span className="park-staff-building">Performance center · </span>staff only</span>
        </>}
      </MapHotspots>
      <figcaption>
        Illustrated orientation map · locations approximate, not a seating or shade chart. {" "}
        <ExternalLink compact href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</ExternalLink>
        {" · "}<Link href="/sources#sloan-park-watercolor">Art credits</Link>
      </figcaption>
    </figure>
  );
}
