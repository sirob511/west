import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
import { ExperienceArt } from "@/components/illustrations/ExperienceArt";
export const metadata = pageMetadata({
  title: "Plan Your Wrigleyville West Vacation | Cubs Spring Training",
  description:
    "A practical starting point for your spring training vacation: dates, walkable hotels, airport rides, family outings, dog care and your own saved itinerary.",
  path: "/plan-your-visit",
});
const decisions = [
  {
    id: "car-free",
    title: "Do we need a rental car?",
    answer: "No—stay beside Sloan Park and walk to baseball.",
    href: "/do-you-need-a-car",
    label: "See the two hotels & airport ride",
  },
  {
    id: "stay",
    title: "Where should we stay?",
    answer: "Start with Courtyard or Sheraton at Wrigleyville West.",
    href: "/where-to-stay",
    label: "Choose your home base",
  },
  {
    id: "getting-here",
    title: "Which airport should we use?",
    answer:
      "PHX is the closer option: about 15 minutes driving without traffic.",
    href: "/do-you-need-a-car",
    label: "Plan the airport transfer",
  },
  {
    id: "families",
    title: "What can we do with the kids?",
    answer: "Make Riverview Park your nearby break between baseball outings.",
    href: "/beyond-baseball",
    label: "Make time between games",
  },
  {
    id: "eat",
    title: "Where do we eat?",
    answer: "Keep game-day meals close; choose the meal before the restaurant.",
    href: "/food-and-drink",
    label: "Breakfast, dinner & more choice",
  },
  {
    id: "dog",
    title: "Can we bring our dog?",
    answer:
      "Yes, with a hotel that accepts dogs and a care plan for game time.",
    href: "/spring-training-with-a-dog",
    label: "Plan the trip with your dog",
  },
  {
    id: "sun",
    title: "What should we bring?",
    answer:
      "Keep the bag small. Bring water, sun protection and your mobile tickets.",
    href: "/sloan-park#rules",
    label: "Pack for the ballpark",
  },
  {
    id: "accessibility",
    title: "What if we need extra assistance?",
    answer:
      "Plan the route, room and ballpark support around your group’s needs.",
    href: "/sloan-park#layout",
    label: "Check access & arrival options",
  },
];
export default function PlanPage() {
  return (
    <div className="guide-wrap">
      <header className="answer-hero hub-opening">
        <div>
          <p className="eyebrow">Your destination: Wrigleyville West, Mesa</p>
          <h1>
            Less figuring it out.
            <br />
            <em>More looking forward.</em>
          </h1>
          <p>
            Choose your game, stay nearby, and give the days around it a little
            shape. Here are the decisions that make the trip easier.
          </p>
          <Link href="/my-trip" className="btn btn-primary">
            Build my trip →
          </Link>
        </div>
        <ExperienceArt object="transport" eager />
      </header>
      <section id="your-day" className="planner-prompt">
        <div>
          <p className="eyebrow">A plan you can save, share & print</p>
          <h2>Put your vacation in one place.</h2>
          <p>
            Your dates, real Cubs games, and the experiences your people will
            enjoy.
          </p>
        </div>
        <Link href="/my-trip" className="btn btn-primary">
          Open my trip →
        </Link>
      </section>
      <section className="decision-grid guide-section">
        {decisions.map((d) => (
          <article id={d.id} key={d.id}>
            <h2>{d.title}</h2>
            <p>{d.answer}</p>
            <Link href={d.href} className="text-link">
              {d.label} →
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
