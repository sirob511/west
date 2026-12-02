import { BookingLink, BookingDisclosure } from "@/components/ui/BookingLink";
export function HotelShortlist() {
  return (
    <>
      <div className="hotel-pair">
        <article className="hotel-choice">
          <div className="hotel-choice-top">
            <span className="walk-tag">≈ 5 min walk</span>
          </div>
          <h3>
            Courtyard Mesa
            <br />
            <em>at Wrigleyville West</em>
          </h3>
          <p>
            Outdoor pool. Breakfast and coffee at the Bistro.
          </p>
          <div className="hotel-choice-bottom">
            <BookingLink id="courtyard" className="btn btn-primary">
              Check rooms & dates ↗
            </BookingLink>
          </div>
        </article>
        <article className="hotel-choice">
          <div className="hotel-choice-top">
            <span className="walk-tag">≈ 5 min walk</span>
          </div>
          <h3>
            Sheraton Mesa Hotel
            <br />
            <em>at Wrigleyville West</em>
          </h3>
          <p>
            Beside Riverview Park. Pools and on-site dining.
          </p>
          <div className="hotel-choice-bottom">
            <BookingLink id="sheraton" className="btn btn-primary">
              Check rooms & dates ↗
            </BookingLink>
          </div>
        </article>
      </div>
      <p className="fine-print">
        Walking times are estimates from Sloan Park and don’t assess accessibility.
        Confirm room type, total price and cancellation terms with the hotel.
      </p>
      <BookingDisclosure ids={["courtyard", "sheraton"]} />
    </>
  );
}
