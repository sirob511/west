import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { BookingLink } from "@/components/ui/BookingLink";
export const metadata = pageMetadata({
  title: "Cubs Spring Training With a Dog: Hotels & Sloan Park Rules",
  description:
    "Dogs can join your Mesa trip, but pets cannot enter Sloan Park. Find nearby dog-friendly hotels, current pet fees, game-time care tips and Riverview Park walks.",
  path: "/spring-training-with-a-dog",
});
export default function DogPage() {
  return (
    <div className="guide-wrap dog-guide">
      <header className="answer-hero experience-opening">
        <div>
          <h1>Spring training with your dog</h1>
          <p>
            Pets can stay at these nearby hotels, but cannot enter Sloan Park.
            Arrange care during games.
          </p>
          <p className="dog-policy-note">
            Qualifying service animals are excepted.{" "}
            <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide/accessibility">
              Sloan Park access policy ↗
            </ExternalLink>
          </p>
        </div>
        <ExperienceArt object="dog" eager />
      </header>
      <section className="guide-section">
        <div className="section-heading">
          <h2>Dog-friendly hotels near Sloan Park</h2>
        </div>
        <div className="hotel-pair">
          <article className="hotel-choice">
            <h3>Courtyard Mesa at Wrigleyville West</h3>
            <p>
              <strong>$50 non-refundable fee per stay.</strong> Maximum of two
              pets per room.
            </p>
            <BookingLink id="courtyard" className="btn btn-primary">
              Rooms & pet policy ↗
            </BookingLink>
          </article>
          <article className="hotel-choice">
            <h3>Sheraton Mesa Hotel at Wrigleyville West</h3>
            <p>
              <strong>$50 non-refundable fee per stay.</strong> Maximum of two
              pets per room, up to 60 lb each.
            </p>
            <BookingLink id="sheraton" className="btn btn-primary">
              Rooms & pet policy ↗
            </BookingLink>
          </article>
        </div>
        <p className="fine-print">
          Hotel policies checked December 2, 2026. Confirm your dog’s eligibility,
          pet-room availability and total fees before booking. Service-animal
          access is separate from pet policies.
        </p>
      </section>
      <section className="dog-care">
          <h2>Care during the game</h2>
          <p>
            Ask for the hotel’s unattended-pet policy before leaving your dog alone.
            If needed, arrange:
          </p>
          <ul className="advice-list">
            <li>
              <strong>A sitter:</strong> confirm the hotel allows room access.
            </li>
            <li>
              <strong>Day care or boarding:</strong> check intake requirements,
              trial visits and pickup hours.
            </li>
            <li>
              <strong>Split the outing:</strong> one adult stays with the dog.
            </li>
          </ul>
          <p>
            Allow time for handover and transport. Never leave your dog waiting
            in a parked car.
          </p>
      </section>
      <section className="guide-section destination-feature">
        <PlacePhoto place="park" />
        <div>
          <h2>Walks at Riverview Park</h2>
          <p>
            Use a physical leash no longer than six feet. Keep dogs out of
            playgrounds, follow posted closures and pick up waste.
          </p>
          <p>
            Walk during cooler hours and bring water and a bowl.
          </p>
          <ExternalLink
            href="https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Park-Rules"
            className="text-link"
          >
            Mesa park rules ↗
          </ExternalLink>
        </div>
      </section>
      <section className="guide-section guide-faq">
        <details>
          <summary>Flying & airport rides</summary>
          <p>
            Check your airline’s pet requirements and book a pet-accepting airport
            transfer; not every rideshare takes dogs.
          </p>
          <p>
            A rental car may help with care drop-offs. Choose the care location
            before deciding on transport.
          </p>
          <Link href="/do-you-need-a-car" className="text-link">
            Rental cars & airport transfers →
          </Link>
        </details>
        <details>
          <summary>What to pack</summary>
          <p>
            Usual food, medication, leash, waste bags, water bowl, bedding and
            records required by your airline, hotel or care provider. Keep a
            local veterinary contact handy.
          </p>
        </details>
        <details>
          <summary>Restaurant patios & hotel common areas</summary>
          <p>
            Ask restaurants about patio pet rules. A pet-friendly hotel’s
            restaurant and pool areas may have separate restrictions.
          </p>
          <Link href="/food-and-drink" className="text-link">
            Places to eat →
          </Link>
        </details>
      </section>
      <p className="guide-sources">
        Park policies reviewed November 30, 2026 ·{" "}
        <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide/accessibility">
          Sloan Park access ↗
        </ExternalLink>{" "}
        ·{" "}
        <ExternalLink href="https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Park-Rules">
          Mesa park rules ↗
        </ExternalLink>
      </p>
    </div>
  );
}
