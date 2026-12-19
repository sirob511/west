import Link from "next/link";

export function MapCredits({ href = "/sources#osm" }: { href?: string }) {
  return <Link href={href} className="map-credit-info" aria-label="Map credits" title="Map credits">i</Link>;
}
