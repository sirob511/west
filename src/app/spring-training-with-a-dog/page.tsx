import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
import { PlacePhoto } from "@/components/illustrations/PlacePhoto";
import { SaveExperience } from "@/components/planner/SaveExperience";
import { BookingLink } from "@/components/ui/BookingLink";
import { JsonLd } from "@/components/ui/JsonLd";
export const metadata = pageMetadata({
  title: "Cubs Spring Training With a Dog | Wrigleyville West Pet Travel Guide",
  description:
    "Yes, you can plan a Cubs spring training vacation with your dog. Compare nearby pet policies, arrange care during games, and plan leashed walks around Riverview Park.",
  path: "/spring-training-with-a-dog",
});
const faqs = [
  {
    q: "Can I bring my dog to Sloan Park?",
    a: "Pets are not admitted; qualifying service animals are excepted. Check the club’s current access policy.",
  },
  {
    q: "Which hotels near Sloan Park accept dogs?",
    a: "Courtyard Mesa at Wrigleyville West and Sheraton Mesa Hotel at Wrigleyville West currently list pet acceptance. Confirm your dog’s eligibility, fees, room availability and unattended-pet rules directly before booking.",
  },
  {
    q: "Can I leave my dog alone in the hotel during a game?",
    a: "Do not assume so. Ask the hotel for its unattended-pet rule and arrange a suitable sitter or day care if needed. Confirm hours and any assessment or vaccination requirements with the care provider.",
  },
  {
    q: "Can I walk my dog at Riverview Park?",
    a: "Mesa permits controlled dogs on a physical leash no longer than six feet in its parks. Keep dogs out of playgrounds, obey posted closures and pick up waste.",
  },
];
export default function DogPage() {
  return (
    <div className="guide-wrap dog-guide">
      <header className="answer-hero experience-opening">
        <div>
          <p className="eyebrow">
            Spring training with your dog · Mesa, Arizona
          </p>
          <h1>
            Yes, bring your dog.
            <br />
            <em>Plan their day, too.</em>
          </h1>
          <p>
            A dog-friendly Cubs vacation starts with three things: a hotel that
            accepts your dog, care while you’re at baseball, and relaxed walks
            between games.
          </p>
          <p className="answer-callout">
            Pets are not admitted to Sloan Park; qualifying service animals are
            excepted.{" "}
            <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide/accessibility">
              Check the club’s access policy ↗
            </ExternalLink>
          </p>
          <SaveExperience id="dog" />
        </div>
        <ExperienceArt object="dog" eager />
      </header>
      <section className="dog-priorities">
        <p className="eyebrow">Book in this order</p>
        <ol>
          <li>
            <strong>Confirm the dog’s room</strong>
            <span>Acceptance, total fees & alone-in-room rules.</span>
          </li>
          <li>
            <strong>Arrange game-time care</strong>
            <span>Cover your travel, the game and pickup.</span>
          </li>
          <li>
            <strong>Then book your baseball</strong>
            <span>Make the day work for everyone.</span>
          </li>
        </ol>
      </section>
      <section className="guide-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Two close places to start</p>
            <h2>
              A short walk from baseball.
              <br />
              <em>A proper base for both of you.</em>
            </h2>
          </div>
        </div>
        <div className="hotel-pair">
          <article className="hotel-choice">
            <p className="eyebrow">Courtyard Mesa at Wrigleyville West</p>
            <h3>Pets currently welcome.</h3>
            <p>
              The hotel currently lists a{" "}
              <strong>$50 non-refundable fee per stay</strong> and a maximum of{" "}
              <strong>two pets per room</strong>.
            </p>
            <p>
              Ask about any size or breed restrictions, pet-room availability,
              and whether your dog may be left unattended.
            </p>
            <BookingLink id="courtyard" className="btn btn-primary">
              Check the hotel & pet policy ↗
            </BookingLink>
          </article>
          <article className="hotel-choice">
            <p className="eyebrow">Sheraton Mesa Hotel at Wrigleyville West</p>
            <h3>Dog-friendly rooms listed.</h3>
            <p>
              The hotel currently lists a{" "}
              <strong>$50 non-refundable fee per stay</strong>, a{" "}
              <strong>60 lb maximum pet weight</strong>, and up to{" "}
              <strong>two pets per room</strong>.
            </p>
            <p>
              Confirm that your dog and chosen room qualify, and ask for the
              unattended-pet policy before paying.
            </p>
            <BookingLink id="sheraton" className="btn btn-primary">
              Check the hotel & pet policy ↗
            </BookingLink>
          </article>
        </div>
        <p className="fine-print">
          Official hotel policies checked November 30, 2026. These are published
          policies, not a guarantee for your dates. Service-animal arrangements
          are distinct from pet policies; ask the property directly about access
          needs.
        </p>
      </section>
      <section className="answer-details">
        <div>
          <p className="eyebrow">The part to settle before tickets</p>
          <h2>Who’s with the dog while you’re at the game?</h2>
          <p>
            A hotel accepting dogs doesn’t automatically mean dogs can be left
            alone. Get the rule in writing, then choose a plan that suits your
            dog.
          </p>
          <ul className="advice-list">
            <li>
              <strong>A sitter:</strong> confirm that the hotel allows the
              arrangement and that the sitter can access the room.
            </li>
            <li>
              <strong>Day care or boarding:</strong> check intake requirements,
              trial visits, opening hours and the latest pickup time before
              paying.
            </li>
            <li>
              <strong>Split the outing:</strong> one adult can enjoy park time
              with the dog while others attend baseball. Plan this before buying
              everyone a ticket.
            </li>
          </ul>
          <p>
            Leave time on both sides of the game for handover and transport.
            Never use a parked car as the dog’s waiting place.
          </p>
        </div>
        <aside className="decision-note">
          <h2>Ask these five questions.</h2>
          <ol className="advice-list">
            <li>Is my dog accepted in this room for these dates?</li>
            <li>What is the total pet fee, including any deposit?</li>
            <li>Can my dog be left alone, and under what conditions?</li>
            <li>Where are the permitted walking and relief areas?</li>
            <li>What happens if my dog barks or becomes distressed?</li>
          </ol>
          <p className="fine-print">
            We have not vetted a local care provider, so this guide doesn’t
            label one as recommended or available.
          </p>
        </aside>
      </section>
      <section className="guide-section destination-feature">
        <PlacePhoto place="park" />
        <div>
          <p className="eyebrow">Together between games</p>
          <h2>
            Start with a gentle
            <br />
            <em>Riverview Park walk.</em>
          </h2>
          <p>
            Keep your dog under control on a physical leash no longer than six
            feet. Dogs must stay out of playgrounds; follow posted closures and
            clean up waste.
          </p>
          <p>
            Choose cooler times, bring water and a bowl, and keep the walk short
            enough for your dog. Check conditions before setting out.
          </p>
          <ExternalLink
            href="https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Park-Rules"
            className="text-link"
          >
            City of Mesa park rules ↗
          </ExternalLink>
        </div>
      </section>
      <section className="answer-details">
        <div>
          <h2>Getting here & eating out.</h2>
          <p>
            If you’re flying, confirm the airline’s pet requirements before
            booking. Arrange a pet-accepting airport transfer; don’t assume
            every rideshare can take your dog.
          </p>
          <p>
            A rental car can make care drop-offs easier. For a stay close to
            Sloan Park, decide transport after choosing the care location.
          </p>
          <Link href="/do-you-need-a-car" className="text-link">
            Work out your transport →
          </Link>
        </div>
        <div>
          <h2>Bring the familiar things.</h2>
          <p>
            Pack your usual food, medication, leash, waste bags, water bowl,
            bedding and the records your airline, hotel or care provider
            requires. Keep a local veterinary contact handy.
          </p>
          <p>
            Call restaurants about patio pet rules. A pet-friendly hotel’s
            restaurant and pool areas may have separate restrictions.
          </p>
          <Link href="/food-and-drink" className="text-link">
            Start planning meals →
          </Link>
        </div>
      </section>
      <section className="planner-prompt">
        <div>
          <p className="eyebrow">One vacation. Everyone included.</p>
          <h2>Put dog time into the plan.</h2>
          <p>
            Add “With a dog” to your trip for morning walks, a game-time care
            reminder and an evening reunion.
          </p>
        </div>
        <Link href="/my-trip" className="btn btn-primary">
          Open my trip →
        </Link>
      </section>
      <section className="guide-section guide-faq">
        <h2>Before you go.</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
      <p className="guide-sources">
        Reviewed November 30, 2026 ·{" "}
        <ExternalLink href="https://www.mlb.com/cubs/sloan-park/guide/accessibility">
          Sloan Park accessibility policy ↗
        </ExternalLink>{" "}
        ·{" "}
        <ExternalLink href="https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Park-Rules">
          Mesa park rules ↗
        </ExternalLink>{" "}
        · Hotel policy sources are linked above.
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </div>
  );
}
