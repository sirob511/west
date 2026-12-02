import Link from "next/link";
import { pageMetadata } from "@/lib/meta";
export const metadata = pageMetadata({
  title: "Plan Your Wrigleyville West Vacation | Cubs Spring Training",
  description:
    "A practical starting point for your spring training vacation: dates, walkable hotels, airport rides, family outings and dog care.",
  path: "/plan-your-visit",
});
const decisions = [
  {
    id: "car-free",
    title: "Do we need a rental car?",
    answer: "No—stay beside Sloan Park and walk to baseball.",
    href: "/do-you-need-a-car",
  },
  {
    id: "stay",
    title: "Where should we stay?",
    answer: "Start with Courtyard or Sheraton at Wrigleyville West.",
    href: "/where-to-stay",
  },
  {
    id: "getting-here",
    title: "Which airport should we use?",
    answer:
      "PHX is the closer option: about 15 minutes driving without traffic.",
    href: "/do-you-need-a-car",
  },
  {
    id: "families",
    title: "What can we do with the kids?",
    answer: "Riverview Park has playgrounds beside the ballpark.",
    href: "/beyond-baseball",
  },
  {
    id: "eat",
    title: "Where do we eat?",
    answer: "",
    href: "/food-and-drink",
  },
  {
    id: "dog",
    title: "Can we bring our dog?",
    answer:
      "Yes, with a hotel that accepts dogs and a care plan for game time.",
    href: "/spring-training-with-a-dog",
  },
  {
    id: "sun",
    title: "What should we bring?",
    answer:
      "Keep the bag small. Bring water, sun protection and your mobile tickets.",
    href: "/sloan-park#rules",
  },
  {
    id: "accessibility",
    title: "What if we need extra assistance?",
    answer: "",
    href: "/sloan-park#layout",
  },
];
export default function PlanPage() {
  return (
    <div className="guide-wrap">
      <header className="guide-opening">
        <h1>Visitor essentials</h1>
      </header>
      <span id="your-day" />
      <section className="decision-grid guide-section">
        {decisions.map((d) => (
          <article id={d.id} key={d.id}>
            <h2><Link href={d.href} className="text-link">{d.title}</Link></h2>
            {d.answer && <p>{d.answer}</p>}
          </article>
        ))}
      </section>
    </div>
  );
}
