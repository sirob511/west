import Link from "next/link";
import "@/app/hotel-map.css";
import { HotelMapGuide } from "@/components/guide/HotelMapGuide";
import { MapArtwork } from "@/components/guide/OrientationMap";
import { BookingLink } from "@/components/ui/BookingLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { hotels, hotelLocations, hotelWalkingDirections } from "@/data/hotels";

export const hotelSummary = "7 walkable hotels, about 5–30 minutes";

const shortHotelNames = Object.fromEntries(hotelLocations.map((place) => [place.id, place.label]));

export function HotelGuide({ home = false }: { home?: boolean }) {
  return (
    <>
      <HotelMapGuide
        locations={hotelLocations}
        comparison={<>
          {home && <p className="hotel-summary">{hotelSummary}</p>}
          <section className="hotel-walk-comparison" aria-labelledby="compare-hotel-walks">
            <h2 id="compare-hotel-walks">Walks to First Base Gate</h2>
            <ul>
              {[...hotels].sort((a, b) => a.walk.minutes - b.walk.minutes).map((hotel) => (
                <li key={hotel.id}>
                  <Link href={`#hotel-${hotel.id}`}>
                    <span className="hotel-walk-number" aria-hidden="true">{hotel.number}</span>
                    <span className="hotel-name-full">{hotel.name}</span>
                    <span className="hotel-name-short">{shortHotelNames[hotel.locationId]}</span>
                  </Link>
                  <span>~{hotel.walk.minutes} min</span>
                </li>
              ))}
            </ul>
          </section>
        </>}
        notes={hotelLocations.map((place) => {
          const hotel = hotels.find((entry) => entry.locationId === place.id)!;
          return { locationId: place.id, content: <>
            <div className="hotel-note-heading">
              <h2><span className="hotel-map-number" aria-hidden="true">{place.number}</span><span className="hotel-note-name">{place.label}</span><BookingLink id={hotel.bookingId} className="hotel-note-title">{place.label}</BookingLink></h2>
              <p><strong>~{place.minutes} min walk</strong> to Sloan Park</p>
            </div>
            <p className="hotel-note-fact">{hotel.summary}</p>
            <div className="hotel-note-links">
              <BookingLink id={hotel.bookingId}>Rooms & dates</BookingLink>
              <ExternalLink href={hotelWalkingDirections(hotel)} className="text-link">Walking directions</ExternalLink>
            </div>
          </> };
        })}
        cards={hotels.map((hotel) => ({
          id: hotel.id, locationId: hotel.locationId, name: hotel.name,
          content: <>
            <h2 id={`hotel-heading-${hotel.id}`}>
              <span aria-hidden="true">{hotel.number}</span>
              <BookingLink id={hotel.bookingId} className="hotel-title-link">
                <span className="hotel-name-full">{hotel.name}</span>
                <span className="hotel-name-short">{shortHotelNames[hotel.locationId]}</span>
              </BookingLink>
            </h2>
            <p className="hotel-walk"><strong>~{hotel.walk.minutes} min walk</strong> to Sloan Park · {hotel.walk.miles.toFixed(1)} miles</p>
            <p>{hotel.summary}</p>
            <p>{hotel.walkNote}</p>
            <p className="hotel-address">{hotel.address}</p>
            <div className="hotel-links">
              <BookingLink id={hotel.bookingId}>Check availability</BookingLink>
              <ExternalLink href={hotelWalkingDirections(hotel)} className="text-link">Walking directions</ExternalLink>
            </div>
          </>,
        }))}
      >
        <MapArtwork />
      </HotelMapGuide>
      <p className="fine-print">Walking estimates use mapped pedestrian routes at 3 mph, rounded up to 5 minutes. Allow extra time for crossings, heat and entering the park. The west-side routes follow Rio Salado Parkway through the Loop 101 interchange.</p>
      <section className="guide-section answer-details">
        <div>
          <h2>Before booking</h2>
          <ul className="advice-list">
            <li>
              <strong>With kids:</strong> choose your bed setup and a room rate
              that includes breakfast if you want it covered.
            </li>
            <li>
              <strong>With a dog:</strong> check the hotel’s pet policy and arrange care during games.{" "}
              <Link href="/spring-training-with-a-dog">
                Pet fees & rules →
              </Link>
            </li>
            <li>
              <strong>Without a car:</strong>{" "}
              <Link href="/do-you-need-a-car">Airport rides & walking distances →</Link>
            </li>
          </ul>
        </div>
        <aside className="decision-note">
          <h2>For the shortest walk</h2>
          <p>Choose Courtyard or Sheraton if you want to be beside the ballpark. Homewood and TownePlace have kitchens if you’re staying longer.</p>
          <p className="fine-print"><Link href="/sources#courtyard">Hotel sources</Link> · <Link href="/sources#valhalla">Walking estimates</Link></p>
        </aside>
      </section>
    </>
  );
}
