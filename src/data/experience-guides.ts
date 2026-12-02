import type { ExperienceId } from "./experiences";
import type { ArtObject } from "@/components/illustrations/ExperienceArt";
type Guide = {
  id: ExperienceId;
  object: ArtObject;
  label: string;
  title: string;
  description: string;
  answer?: string;
  sections: {
    title: string;
    body: string;
    link?: { href: string; label: string };
  }[];
  faqs: { q: string; a: string }[];
  sources: { href: string; label: string }[];
};
export const guides: Record<string, Guide> = {
  "watch-practice": {
    id: "practice",
    object: "practice",
    label: "Watch Cubs practice",
    title: "Watch Cubs practice",
    description:
      "Where to watch Cubs spring training practice, public field access, and the latest workout information for Sloan Park.",
    answer:
      "Public practice fields are west of Sloan Park. Check the club’s current workout schedule and access before going.",
    sections: [
      {
        title: "The practice fields",
        body: "The main fields are just west of Sloan Park; public fields 3–6 are farther west. Follow signs and staff directions. The performance center is private.",
        link: {
          href: "/neighborhood#place-practice-west",
          label: "Practice field map",
        },
      },
      {
        title: "2027 access",
        body: "2027 workout times and public access have not been announced. Previous-season guidance does not confirm access for your visit.",
        link: {
          href: "https://www.mlb.com/cubs/sloan-park/schedule/practice",
          label: "Official practice information",
        },
      },
      {
        title: "Bring water and sun protection",
        body: "Allow time for the walk back before your game. Player appearances and workout times vary.",
        link: { href: "/autographs", label: "Autographs" },
      },
    ],
    faqs: [
      {
        q: "Can we watch practice every day?",
        a: "Daily public access is not confirmed for 2027. The game schedule alone does not tell you whether workouts are accessible.",
      },
      {
        q: "Will we see a particular player?",
        a: "There is no guarantee. Player assignments and activity change.",
      },
    ],
    sources: [
      {
        href: "https://www.mlb.com/cubs/sloan-park/schedule/practice",
        label: "Official practice schedule",
      },
    ],
  },
  autographs: {
    id: "autographs",
    object: "autographs",
    label: "Cubs spring training autographs",
    title: "Cubs autographs",
    description:
      "Cubs autograph opportunities near Sloan Park: the Field 1 children’s area, Home Plate Gate, what to bring, and access to confirm for 2027.",
    answer:
      "Fans report opportunities near Field 1 and Home Plate Gate. Signatures are never guaranteed.",
    sections: [
      {
        title: "Field 1 · Children 12 and under",
        body: "A 2026 visitor report describes a children’s autograph area near Field 1 and the Red Lot. The 2027 arrangements are not confirmed; ask staff before waiting.",
        link: {
          href: "/neighborhood#place-practice-main",
          label: "Field 1 location",
        },
      },
      {
        title: "Home Plate Gate",
        body: "Fans have reported occasional signatures by the player walkway. Stay in public areas, keep the walkway clear, and follow staff directions.",
        link: {
          href: "/sloan-park#layout",
          label: "Ballpark gates",
        },
      },
      {
        title: "Bring an item and a pen",
        body: "Have them ready. Don’t call players away from work or enter restricted areas.",
      },
    ],
    faqs: [
      {
        q: "Does arriving early guarantee an autograph?",
        a: "No. Players may sign briefly, take a different route, or not stop. There is no scheduled signing at these locations.",
      },
    ],
    sources: [
      {
        href: "https://www.bleedcubbieblue.com/chicago-cubs-spring-training/201926/2026-arizona-spring-training-visitors-guide",
        label: "2026 visitor report",
      },
      {
        href: "https://www.springtrainingconnection.com/autographs/cubs.html",
        label: "Autograph locations (undated)",
      },
    ],
  },
  gear: {
    id: "gear",
    object: "gear",
    label: "Cubs gear at Sloan Park",
    title: "Cubs gear at Sloan Park",
    description:
      "Find the Cubs store inside Sloan Park’s Right Field Gate, with store hours and non-game-day access to check before visiting.",
    answer: "The ballpark store is inside Right Field Gate.",
    sections: [
      {
        title: "Hours & entry",
        body: "2027 store hours and non-game-day access are not confirmed. Check directly before visiting without a game ticket.",
        link: {
          href: "https://www.mlb.com/cubs/sloan-park/guide",
          label: "Official visitor guide",
        },
      },
      {
        title: "Shopping during a game",
        body: "Find Right Field Gate on arrival. If you want a particular jersey, size or collectible, ask the store about availability.",
        link: { href: "/sloan-park#layout", label: "Ballpark gates" },
      },
    ],
    faqs: [
      {
        q: "Should I buy something for an autograph?",
        a: "You can bring an item from home. If you plan to buy one at the park, check store access first; stock and signatures are not guaranteed.",
      },
    ],
    sources: [
      {
        href: "https://www.mlb.com/cubs/sloan-park/guide",
        label: "Official ballpark visitor guide",
      },
    ],
  },
  "food-and-drink": {
    id: "food",
    object: "food",
    label: "Where to eat near Sloan Park",
    title: "Eat around the ballpark",
    description:
      "Where to eat near Sloan Park: Courtyard Bistro for breakfast, Sheraton Stats for dinner, and restaurants at Mesa Riverview.",
    sections: [
      {
        title: "Breakfast · Courtyard Bistro",
        body: "Coffee and breakfast next to Sloan Park. Check serving hours and whether breakfast is included in your room rate.",
        link: {
          href: "https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/dining/",
          label: "Bistro menu & hours",
        },
      },
      {
        title: "Dinner · Sheraton’s Stats Sports Grill",
        body: "Currently opens at 5 p.m., so an afternoon game may finish before service starts. Confirm hours for your visit.",
        link: {
          href: "https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/dining/",
          label: "Stats menu & hours",
        },
      },
      {
        title: "More restaurants · Mesa Riverview",
        body: "About a 20-minute walk east of Sloan Park, depending on the restaurant.",
        link: {
          href: "/neighborhood#place-mesa-riverview",
          label: "Mesa Riverview location",
        },
      },
    ],
    faqs: [
      {
        q: "Can our dog join us on a patio?",
        a: "Ask the restaurant. A hotel’s pet policy does not establish access to its restaurant or pool area.",
      },
    ],
    sources: [
      {
        href: "https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/dining/",
        label: "Courtyard dining",
      },
      {
        href: "https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/dining/",
        label: "Sheraton dining",
      },
    ],
  },
  "beyond-baseball": {
    id: "family",
    object: "transport",
    label: "Things to do near Sloan Park",
    title: "Between games",
    description:
      "Things to do near Sloan Park: Riverview Park’s playground and splash pad, lake walks, and other Cactus League ballparks.",
    sections: [
      {
        title: "Riverview Park",
        body: "Next to Sloan Park: lake paths, a shaded playground, climbing structures and a seasonal splash pad. Check splash-pad hours and maintenance closures.",
        link: {
          href: "https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Riverview-Park",
          label: "Park hours & facilities",
        },
      },
      {
        title: "Rio Salado Pathway",
        body: "For a longer walk, the pathway leads toward Tempe Town Lake. Check the distance and return route, and bring water.",
        link: { href: "/neighborhood", label: "Around Sloan Park" },
      },
      {
        title: "Other Cactus League ballparks",
        body: "Allow for a drive to other venues. Check each club’s schedule and tickets before heading out.",
        link: {
          href: "/spring-training#cactus-league",
          label: "Ballparks & driving estimates",
        },
      },
    ],
    faqs: [],
    sources: [
      {
        href: "https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Riverview-Park",
        label: "City of Mesa: Riverview Park",
      },
    ],
  },
};
