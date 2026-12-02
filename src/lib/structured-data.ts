import { awayBallparkDetails } from "@/data/away-ballparks";
import { site } from "@/data/site";
import { cactusParks, driving } from "@/lib/places";

const websiteId = `${site.url}/#website`;
const publisherId = `${site.url}/#publisher`;

/** Identify the independent guide separately from the teams and venues it covers. */
export function websiteStructuredData(): Record<string, unknown>[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      url: site.url,
      description: site.description,
      inLanguage: "en-US",
      publisher: { "@id": publisherId },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": publisherId,
      name: site.name,
      url: site.url,
      description: site.disclosure,
    },
  ];
}

/** Describe the same destinations, order and qualified drive estimates as the guide. */
export function awayBallparksStructuredData(): Record<string, unknown> {
  const pageUrl = `${site.url}/spring-training`;
  const parks = cactusParks
    .filter((park) => park.id !== "venue-4629")
    .sort((a, b) => driving[a.id].minutes - driving[b.id].minutes);

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Away games from Sloan Park",
    description:
      "Nine other Cactus League ballparks, their teams and locations, with approximate driving times from Sloan Park in Mesa, shortest drive first. Allow extra time for rush hour, game-day traffic, parking and the walk to your gate.",
    inLanguage: "en-US",
    isPartOf: { "@id": websiteId },
    publisher: { "@id": publisherId },
    image: `${site.url}/illustrations/cactus-league-watercolor.webp`,
    mainEntity: {
      "@type": "ItemList",
      "@id": `${pageUrl}#ballparks`,
      name: "Ballparks by driving time from Sloan Park",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: parks.length,
      itemListElement: parks.map((park, index) => {
        const details = awayBallparkDetails[park.id];
        const route = driving[park.id];

        return {
          "@type": "ListItem",
          position: index + 1,
          url: `${pageUrl}#ballpark-${park.id}`,
          item: {
            "@type": "StadiumOrArena",
            name: details.name,
            url: details.officialUrl,
            address: details.address,
            geo: {
              "@type": "GeoCoordinates",
              latitude: park.lat,
              longitude: park.lng,
            },
            description: `Spring home of ${park.teams.join(" and ")}. ${details.quickFact} About ${route.minutes} minutes driving and ${route.miles} miles from Sloan Park, without traffic. Allow extra time for rush hour, game-day traffic, parking and the walk to your gate.`,
          },
        };
      }),
    },
  };
}
