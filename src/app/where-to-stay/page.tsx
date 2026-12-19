import Link from "next/link";
import "../hotel-map.css";
import { HotelMapGuide } from "@/components/guide/HotelMapGuide";
import { MapArtwork } from "@/components/guide/OrientationMap";
import { BookingLink } from "@/components/ui/BookingLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { hotels, hotelLocations, hotelWalkingDirections } from "@/data/hotels";
import { hotelsStructuredData } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/meta";
export const metadata = pageMetadata({ path: "/where-to-stay" });
const shortHotelNames: Record<(typeof hotels)[number]["id"], string> = {
  courtyard: "Courtyard Mesa",
  sheraton: "Sheraton Mesa",
  "hilton-garden": "Hilton Garden Inn",
  homewood: "Homewood Suites",
  fairfield: "Fairfield Inn",
  towneplace: "TownePlace Suites",
  "hyatt-place": "Hyatt Place",
};

export default function StayPage() {
  return (
    <div className="guide-wrap hotel-stay-guide">
      <JsonLd data={hotelsStructuredData()} />
      <header className="guide-opening">
        <h1>Hotels near Sloan Park</h1>
        <p>7 walkable hotels, about 5–30 minutes</p>
      </header>
      <HotelMapGuide comparison={<section className="hotel-walk-comparison" aria-labelledby="compare-hotel-walks">
        <h2 id="compare-hotel-walks">Walks to First Base Gate</h2>
        <ul>
          {[...hotels].sort((a, b) => a.walk.minutes - b.walk.minutes).map((hotel) => (
            <li key={hotel.id}>
              <Link href={`#hotel-${hotel.id}`}>
                <span className="hotel-walk-number" aria-hidden="true">{hotel.number}</span>
                <span className="hotel-name-full">{hotel.name}</span>
                <span className="hotel-name-short">{shortHotelNames[hotel.id]}</span>
              </Link>
              <span>~{hotel.walk.minutes} min</span>
            </li>
          ))}
        </ul>
      </section>} locations={hotelLocations} notes={hotelLocations.map((place) => {
        const matching = hotels.filter((hotel) => hotel.locationId === place.id);
        return {
          locationId: place.id,
          mobileAlternatives: matching.length > 1 ? matching.map((hotel) => ({
            id: hotel.id,
            number: hotel.number,
            label: shortHotelNames[hotel.id],
            content: <>
              <div className="hotel-note-heading">
                <h2><span className="hotel-map-number" aria-hidden="true">{hotel.number}</span><BookingLink id={hotel.bookingId} className="hotel-note-title">{shortHotelNames[hotel.id]}</BookingLink></h2>
                <p><strong>~{hotel.walk.minutes} min walk</strong> to Sloan Park</p>
              </div>
              <p className="hotel-note-fact">{hotel.summary}</p>
              <div className="hotel-note-links">
                <BookingLink id={hotel.bookingId}>Rooms & dates</BookingLink>
                <ExternalLink href={hotelWalkingDirections(hotel)} className="text-link">Walking directions</ExternalLink>
              </div>
            </>,
          })) : undefined,
          content: <>
          <div className="hotel-note-heading">
            <h2><span className="hotel-map-number" aria-hidden="true">{place.numberLabel ?? place.number}</span>{matching.length === 1
              ? <BookingLink id={matching[0].bookingId} className="hotel-note-title">{place.label}</BookingLink>
              : <span><BookingLink id="fairfield" className="hotel-note-title">Fairfield</BookingLink> &amp; <BookingLink id="towneplace" className="hotel-note-title">TownePlace</BookingLink></span>}</h2>
            <p><strong>~{place.minutes} min walk</strong> to Sloan Park</p>
          </div>
          <p className="hotel-note-fact">{matching.length === 2
            ? "One address, two hotels. Both include breakfast; TownePlace adds a kitchen."
            : matching[0].summary}</p>
          <div className="hotel-note-links">
            {matching.map((hotel) => <BookingLink key={hotel.id} id={hotel.bookingId}>{matching.length === 1 ? "Rooms & dates" : hotel.id === "fairfield" ? "Fairfield rooms" : "TownePlace rooms"}</BookingLink>)}
            <ExternalLink href={hotelWalkingDirections(matching[0])} className="text-link">Walking directions</ExternalLink>
          </div>
        </> };
      })} cards={hotels.map((hotel) => ({
        id: hotel.id, locationId: hotel.locationId, name: hotel.name,
        content: <>
          <h2 id={`hotel-heading-${hotel.id}`}>
            <span aria-hidden="true">{hotel.number}</span>
            <BookingLink id={hotel.bookingId} className="hotel-title-link">
              <span className="hotel-name-full">{hotel.name}</span>
              <span className="hotel-name-short">{shortHotelNames[hotel.id]}</span>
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
      }))}>
        <MapArtwork linkAttribution={false} />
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
    </div>
  );
}
