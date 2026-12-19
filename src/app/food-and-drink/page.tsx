import { ExternalLink } from "@/components/ui/ExternalLink";
import { diningAreas } from "@/data/sloan-park-dining";
import { hotelWalkDestination } from "@/data/hotels";
import { pageMetadata } from "@/lib/meta";
import "./dining.css";

export const metadata = pageMetadata({ path: "/food-and-drink" });

function walkingMap(name: string, area: string) {
  const params = new URLSearchParams({
    api: "1",
    origin: `${hotelWalkDestination.lat},${hotelWalkDestination.lng}`,
    destination: `${name}, ${area}`,
    travelmode: "walking",
  });
  return `https://www.google.com/maps/dir/?${params}`;
}

export default function Page() {
  return (
    <div className="guide-wrap field-guide dining-guide">
      <header className="guide-opening">
        <h1>Eat around the ballpark</h1>
        <p>Food and drink within about a 30-minute walk of Sloan Park.</p>
      </header>
      <nav className="dining-jump" aria-label="Dining areas">
        {diningAreas.map((area) => <a key={area.id} href={`#${area.id}`}>{area.name}</a>)}
      </nav>
      {diningAreas.map((area) => (
        <section className="dining-area" id={area.id} key={area.id} aria-labelledby={`${area.id}-heading`}>
          <h2 id={`${area.id}-heading`}>{area.name}</h2>
          <ul className="dining-list">
            {area.venues.map(([name, cuisine, website]) => (
              <li key={name}>
                <div className="dining-venue">
                  <div className="dining-name">
                    <ExternalLink href={website} compact>{name}</ExternalLink>
                    <span className="dining-time">{area.walk} walk</span>
                  </div>
                  <span className="dining-cuisine">{cuisine}</span>
                </div>
                <ExternalLink className="dining-map-link" href={walkingMap(name, area.mapArea)} aria-label={`Walking map to ${name}`} compact>Map</ExternalLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="dining-note">Area estimates from First Base Gate. Check the map for your route.</p>
      <p className="guide-sources">
        <ExternalLink href={diningAreas[1].directory} compact>Mesa Riverview dining</ExternalLink>{" · "}
        <ExternalLink href={diningAreas[2].directory} compact>Tempe Marketplace dining</ExternalLink>
      </p>
    </div>
  );
}
