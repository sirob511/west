import Link from "next/link";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata({
  title: "Visitor Essentials | Cubs Spring Training in Mesa",
  description:
    "Answers to common Sloan Park visitor questions: rental cars, nearby hotels, airports, food, family outings, dogs, packing and accessibility.",
  path: "/plan-your-visit",
});

const questions = [
  {
    id: "car-free",
    title: "Do I need a rental car?",
    lead: "No, if your trip centers on Sloan Park.",
    answer:
      "Stay beside the ballpark, walk to games and practice, and use a rideshare for the airport. A car becomes useful for visiting other ballparks or exploring farther across the Valley.",
    href: "/do-you-need-a-car",
    linkLabel: "Airport rides, parking & when a car helps",
  },
  {
    id: "stay",
    title: "Where should we stay?",
    lead: "Start with the two hotels beside Sloan Park.",
    answer:
      "Courtyard Mesa at Wrigleyville West and Sheraton Mesa Hotel at Wrigleyville West both put baseball within walking distance. Compare their rooms, parking and pet policies before booking.",
    href: "/where-to-stay",
    linkLabel: "Compare nearby hotels",
  },
  {
    id: "getting-here",
    title: "Which airport should we use?",
    lead: "Phoenix Sky Harbor (PHX) is the closer option.",
    answer:
      "Allow about 15 minutes of driving to Sloan Park without traffic, plus time for bags and pickup. Phoenix–Mesa Gateway (AZA) is a different airport, roughly a 35-minute drive away. Game traffic can add time to either trip.",
    href: "/do-you-need-a-car",
    linkLabel: "Airport & transportation details",
  },
  {
    id: "families",
    title: "What can we do with the kids?",
    lead: "Riverview Park is an easy outing beside the ballpark.",
    answer:
      "Head east of Sloan Park for playgrounds, climbing areas and paths around the lake. It fits well before or after baseball; bring water and sun protection for the walk.",
    href: "/beyond-baseball",
    linkLabel: "Explore beyond baseball",
  },
  {
    id: "eat",
    title: "Where do we eat?",
    lead: "Start with the neighboring hotels for an easy walk.",
    answer:
      "The Courtyard Bistro serves breakfast and coffee. Stats Sports Grill at the Sheraton is an evening meal option. For more choices, Mesa Riverview has restaurants roughly a 20-minute walk away, depending on where you go.",
    href: "/food-and-drink",
    linkLabel: "Food & drink near Sloan Park",
  },
  {
    id: "dog",
    title: "Can we bring our dog?",
    lead: "Yes, with a pet-friendly room and a care plan for game time.",
    answer:
      "Pets cannot enter Sloan Park; qualifying service animals are an exception. Check your hotel’s rules about leaving a dog alone in the room, and arrange care during the game if needed.",
    href: "/spring-training-with-a-dog",
    linkLabel: "Hotels, walks & game-time dog care",
  },
  {
    id: "sun",
    title: "What should we bring?",
    lead: "Pack light, with water and sun protection.",
    answer:
      "Bring a hat, sunscreen and a charged phone with your mobile tickets ready. Keep your bag small and have a card or mobile wallet for purchases. Check the ballpark’s bag, food and water rules before packing.",
    href: "/sloan-park#rules",
    linkLabel: "Sloan Park packing & entry rules",
  },
  {
    id: "accessibility",
    title: "What if we need extra assistance?",
    lead: "Arrange accessible seating or mobility assistance before booking.",
    answer:
      "Contact the Cubs to discuss your needs and the best seating options. On game day, Fan Services is just inside First Base Gate and can help with questions at the park.",
    href: "/sloan-park#layout",
    linkLabel: "Sloan Park arrival & accessibility information",
  },
];

export default function PlanPage() {
  return (
    <div className="guide-wrap visitor-essentials">
      <header className="guide-opening">
        <h1>Visitor essentials</h1>
      </header>
      <span id="your-day" />
      <section className="faq-list" aria-label="Visitor questions">
        {questions.map((question) => (
          <article id={question.id} key={question.id}>
            <h2>{question.title}</h2>
            <p><strong>{question.lead}</strong> {question.answer}</p>
            <Link href={question.href} className="faq-guide-link">
              {question.linkLabel}
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
