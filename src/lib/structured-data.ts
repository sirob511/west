import { awayBallparkDetails } from "@/data/away-ballparks";
import { getGuidePage } from "@/data/guide-pages";
import { hotels, hotelWalkDestination, hotelWalkingMethod } from "@/data/hotels";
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
  const page = getGuidePage("/spring-training");
  const pageUrl = `${site.url}${page.path}`;
  const parks = cactusParks
    .filter((park) => park.id !== "venue-4629")
    .sort((a, b) => driving[a.id].minutes - driving[b.id].minutes);

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: page.title,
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

/** Keep the hotel list and walking estimates aligned with the visible guide. */
export function hotelsStructuredData(): Record<string, unknown> {
  const page = getGuidePage("/where-to-stay");
  const pageUrl = `${site.url}${page.path}`;

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: page.title,
    description: `Seven hotels about 5–30 minutes on foot from Sloan Park, with an illustrated map, walking directions and practical hotel facts. ${hotelWalkingMethod}`,
    inLanguage: "en-US",
    isPartOf: { "@id": websiteId },
    publisher: { "@id": publisherId },
    image: `${site.url}/illustrations/sloan-neighborhood-landmarks.webp`,
    mainEntity: {
      "@type": "ItemList",
      "@id": `${pageUrl}#hotels`,
      name: "Hotels by approximate walking time to Sloan Park",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: hotels.length,
      itemListElement: hotels.map((hotel, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${pageUrl}#hotel-${hotel.id}`,
        item: {
          "@type": "Hotel",
          name: hotel.name,
          url: hotel.href,
          address: hotel.address,
          geo: {
            "@type": "GeoCoordinates",
            latitude: hotel.walk.origin.lat,
            longitude: hotel.walk.origin.lng,
          },
          description: `${hotel.summary} About ${hotel.walk.minutes} minutes / ${hotel.walk.miles} miles on foot to ${hotelWalkDestination.name}. Walking times are estimates at 3 mph, rounded up to five minutes, excluding signal waits, stops, security and walking to a seat.`,
        },
      })),
    },
  };
}
