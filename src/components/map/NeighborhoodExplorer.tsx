import frame from "@/data/map-frame.json";
import { areaLabels, categories, mapPlaces } from "@/lib/places";
import { NeighborhoodMap } from "./NeighborhoodMap";

export function NeighborhoodExplorer({ priority = false }: { priority?: boolean }) {
  return (
    <figure>
      <NeighborhoodMap
        places={mapPlaces}
        categories={categories}
        areaLabels={areaLabels}
        width={frame.width}
        height={frame.height}
        priority={priority}
      />
      <figcaption className="mt-3 text-sm text-ink-soft">
        Interactive map of Wrigleyville West. North is up. Map data ©{" "}
        <a className="link" href="https://www.openstreetmap.org/copyright">
          OpenStreetMap contributors
        </a>
        . A text list of every place on the map follows.
      </figcaption>
    </figure>
  );
}
