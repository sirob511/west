"use client";
import Link from "next/link";
import { useId, useState } from "react";

const plans = [
  {
    name: "First visit",
    stops: [
      [
        "Morning",
        "Take the scenic route",
        "Start with a lake walk at Riverview Park and get to know the neighborhood.",
        "/neighborhood",
        "Explore the area",
      ],
      [
        "Before the game",
        "Arrive with time to spare",
        "Load your mobile tickets. Gates open 90 minutes early under the 2026 policy.",
        "/sloan-park#rules",
        "Entry essentials",
      ],
      [
        "First pitch",
        "Find your happy place",
        "A shaded seat or a blanket on the lawn? Pick your afternoon, then settle in.",
        "/sloan-park#seating",
        "Choose your seats",
      ],
      [
        "After the game",
        "Stay for a little longer",
        "An easy meal at a nearby hotel keeps the evening relaxed. Check dining hours.",
        "/plan-your-visit#eat",
        "Food & drink",
      ],
    ],
  },
  {
    name: "With kids",
    stops: [
      [
        "Morning",
        "Play before first pitch",
        "Try the playground at Riverview Park. Check seasonal splash-pad hours before you go.",
        "/plan-your-visit#families",
        "Family stops",
      ],
      [
        "Before the game",
        "Keep the bag simple",
        "Bring water, hats and your mobile tickets. Check the stroller and bag rules.",
        "/sloan-park#rules",
        "What to bring",
      ],
      [
        "First pitch",
        "Put comfort first",
        "Choose seats with the sun in mind. The lawn is roomy, but plan for full sun.",
        "/sloan-park#seating",
        "Seating choices",
      ],
      [
        "After the game",
        "Leave room for a rest",
        "Keep dinner close and the evening flexible. A walkable hotel makes breaks easier.",
        "/plan-your-visit#stay",
        "Stay nearby",
      ],
    ],
  },
  {
    name: "Baseball all day",
    stops: [
      [
        "Morning",
        "Head to the backfields",
        "Check the daily workout schedule and public access before heading to the practice fields.",
        "/spring-training#practices",
        "Watching practice",
      ],
      [
        "Before the game",
        "Make a proper entrance",
        "Allow time for security, a lap of the concourse and lunch before the game.",
        "/sloan-park#layout",
        "Find your gate",
      ],
      [
        "First pitch",
        "Get close to the game",
        "Compare the infield seats and lawn. Bring a hat and plan around the afternoon sun.",
        "/sloan-park#seating",
        "Choose your view",
      ],
      [
        "After the game",
        "Talk it over at dinner",
        "Try a hotel restaurant nearby, or head farther into Mesa or Tempe for the evening.",
        "/plan-your-visit#eat",
        "Plan dinner",
      ],
    ],
  },
];
const orderedPlans = [plans[1], plans[0], plans[2]];

export function TripPlanner() {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <div className="trip-planner">
      <div
        className="planner-tabs"
        role="group"
        aria-label="Choose your kind of day"
      >
        {orderedPlans.map((p, i) => (
          <button
            key={p.name}
            className="planner-tab"
            type="button"
            aria-pressed={active === i}
            aria-controls={id}
            onClick={() => setActive(i)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div id={id} className="planner-body">
        <p className="sr-only" role="status">
          Suggested itinerary: {orderedPlans[active].name}
        </p>
        <ol className="day-stops">
          {orderedPlans[active].stops.map(
            ([time, title, description, href, label]) => (
              <li className="day-stop" key={time}>
                <span className="stop-time">{time}</span>
                <div className="stop-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link href={href}>{label}</Link>
                </div>
              </li>
            ),
          )}
        </ol>
      </div>
      <p className="planner-note">
        A suggested day, at your pace. Confirm game times, practice access and
        opening hours before you go.
      </p>
    </div>
  );
}
