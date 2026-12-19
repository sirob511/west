export const experiences = [
  {
    id: "game",
    title: "Sloan Park",
    short: "Sloan Park",
    href: "/sloan-park",
    object: "practice",
    description: "Seats, shade, tickets, and what to bring to Sloan Park.",
  },
  {
    id: "practice",
    title: "Watch practice",
    short: "Practice",
    href: "/watch-practice",
    object: "practice",
    description:
      "Public practice fields west of Sloan Park.",
  },
  {
    id: "autographs",
    title: "Autographs",
    short: "Autographs",
    href: "/autographs",
    object: "autographs",
    description: "Field 1 and Home Plate Gate autograph locations.",
  },
  {
    id: "stay",
    title: "Hotels",
    short: "Hotel",
    href: "/where-to-stay",
    object: "stay",
    description: "Courtyard and Sheraton next to Sloan Park.",
  },
  {
    id: "food",
    title: "Eat & drink",
    short: "Food & drink",
    href: "/food-and-drink",
    object: "food",
    description: "Courtyard Bistro, Sheraton Stats Sports Grill and Mesa Riverview.",
  },
  {
    id: "family",
    title: "Explore between games",
    short: "Between games",
    href: "/beyond-baseball",
    object: "transport",
    description: "Riverview Park, lake paths and other Cactus League ballparks.",
  },
  {
    id: "transport",
    title: "Leave the rental car",
    short: "Getting around",
    href: "/do-you-need-a-car",
    object: "transport",
    description: "Airport rides, walkable hotels and parking costs.",
  },
  {
    id: "dog",
    title: "Bring your dog",
    short: "With a dog",
    href: "/spring-training-with-a-dog",
    object: "dog",
    description:
      "Pet fees, game-time care and Mesa park rules.",
  },
] as const;
export type ExperienceId = (typeof experiences)[number]["id"];
