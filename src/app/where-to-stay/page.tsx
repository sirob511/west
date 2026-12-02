import Link from "next/link";
import { HotelShortlist } from "@/components/guide/HotelShortlist";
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
        <h1>
          Stay a short walk from Sloan Park.
        </h1>
      </header>
      <h2 className="sr-only">Two walkable hotels near Sloan Park</h2>
      <HotelShortlist />
      <section className="guide-section answer-details">
        <div>
          <h2>Before booking</h2>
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
          <h2>Another option</h2>
          <p>
            Hyatt Place Phoenix/Mesa is near Mesa Riverview, roughly a 30-minute
            walk from Sloan Park.
          </p>
          <BookingLink id="hyatt">Check Hyatt rooms & dates ↗</BookingLink>
        </aside>
      </section>
    </div>
  );
}
