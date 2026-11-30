import Link from "next/link";
import { HotelShortlist } from "@/components/guide/HotelShortlist";
import { SaveExperience } from "@/components/planner/SaveExperience";
import { BookingLink } from "@/components/ui/BookingLink";
import { pageMetadata } from "@/lib/meta";
export const metadata = pageMetadata({
  title:
    "Where to Stay for Cubs Spring Training: Two Walkable Sloan Park Hotels",
  description:
    "Start with Courtyard or Sheraton at Wrigleyville West for a walkable Cubs spring training trip. Compare priorities, meals, park access and booking checks.",
  path: "/where-to-stay",
});
export default function StayPage() {
  return (
    <div className="guide-wrap">
      <header className="answer-hero">
        <p className="eyebrow">Your Wrigleyville West home base</p>
        <h1>
          Stay by the ballpark.
          <br />
          <em>Get more vacation.</em>
        </h1>
        <p>
          Start with Courtyard or Sheraton at Wrigleyville West. Both are about
          a five-minute walk from Sloan Park: an easy base for games, practice
          and a room break when you need one.
        </p>
        <SaveExperience id="stay" />
      </header>
      <h2 className="sr-only">Two walkable hotels near Sloan Park</h2>
      <HotelShortlist />
      <section className="guide-section answer-details">
        <div>
          <p className="eyebrow">Choose for your people</p>
          <h2>The room matters as much as the address.</h2>
          <ul className="advice-list">
            <li>
              <strong>With kids:</strong> check the bed setup, pool hours and
              whether breakfast is included in your specific rate.
            </li>
            <li>
              <strong>With a dog:</strong> both hotels currently list pet
              acceptance, but confirm restrictions and whether your dog may stay
              alone.{" "}
              <Link href="/spring-training-with-a-dog">
                Read the dog-trip guide →
              </Link>
            </li>
            <li>
              <strong>Without a car:</strong> these are the two places to check
              first.{" "}
              <Link href="/do-you-need-a-car">Plan your airport ride →</Link>
            </li>
            <li>
              <strong>Before paying:</strong> compare the full stay total,
              cancellation deadline and game dates. Rates and availability vary.
            </li>
          </ul>
        </div>
        <aside className="decision-note">
          <h2>If the nearby rooms don’t work.</h2>
          <p>
            Hyatt Place Phoenix/Mesa is another option near Mesa Riverview. It
            is roughly 30 minutes on foot from Sloan Park, so factor in the
            longer walk or rides.
          </p>
          <BookingLink id="hyatt">Check Hyatt rooms & dates ↗</BookingLink>
          <p className="fine-print">
            A wider hotel search can save money on the room but add transport
            cost. Compare the whole trip.
          </p>
        </aside>
      </section>
      <div className="planner-prompt">
        <h2>Now put the stay around your games.</h2>
        <Link href="/my-trip" className="btn btn-primary">
          Build my trip →
        </Link>
      </div>
    </div>
  );
}
