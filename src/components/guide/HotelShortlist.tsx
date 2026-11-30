import { BookingLink, BookingDisclosure } from "@/components/ui/BookingLink";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
export function HotelShortlist() {
  return (
    <>
      <div className="hotel-pair">
        <article className="hotel-choice">
          <div className="hotel-choice-top">
            <span className="eyebrow">The simple ballpark base</span>
            <span className="walk-tag">≈ 5 min walk</span>
          </div>
          <h3>
            Courtyard Mesa
            <br />
            <em>at Wrigleyville West</em>
          </h3>
          <p>
            Across from Sloan Park, with an outdoor pool and the Bistro for
            breakfast and coffee.
          </p>
          <div className="hotel-choice-bottom">
            <ExperienceArt object="stay" />
            <BookingLink id="courtyard" className="btn btn-primary">
              Check rooms & dates ↗
            </BookingLink>
          </div>
        </article>
        <article className="hotel-choice">
          <div className="hotel-choice-top">
            <span className="eyebrow">Baseball + park time</span>
            <span className="walk-tag">≈ 5 min walk</span>
          </div>
          <h3>
            Sheraton Mesa Hotel
            <br />
            <em>at Wrigleyville West</em>
          </h3>
          <p>
            Between the ballpark and Riverview Park, with pools and on-site
            dining for your time between games.
          </p>
          <div className="hotel-choice-bottom">
            <ExperienceArt object="stay" />
            <BookingLink id="sheraton" className="btn btn-primary">
              Check rooms & dates ↗
            </BookingLink>
          </div>
        </article>
      </div>
      <p className="fine-print">
        Walking times are estimates from Sloan Park, not accessibility audits.
        Check room type, total price and cancellation terms with the hotel.
        Illustrations show travel objects, not hotel facilities.
      </p>
      <BookingDisclosure ids={["courtyard", "sheraton"]} />
    </>
  );
}
