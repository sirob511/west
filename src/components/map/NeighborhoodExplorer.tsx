import frame from "@/data/map-frame.json";
import { areaLabels, categories, mapPlaces } from "@/lib/places";
import { NeighborhoodMap } from "./NeighborhoodMap";
export function NeighborhoodExplorer({
  priority = false,
}: {
  priority?: boolean;
}) {
  return (
    <div>
      <NeighborhoodMap
        places={mapPlaces}
        categories={categories}
        areaLabels={areaLabels}
        width={frame.width}
        height={frame.height}
        priority={priority}
      />
      <p className="map-attribution">
        Geography ©{" "}
        <a
          rel="noopener noreferrer"
          target="_blank"
          href="https://www.openstreetmap.org/copyright"
        >
          OpenStreetMap contributors
        </a>
        . North is up. Walking times are estimates from the south side of Sloan
        Park. Photos show the date credited; illustrations are interpretive.
      </p>
    </div>
  );
}
