import type { ExperienceId } from "./experiences";
import type { ArtObject } from "@/components/illustrations/ExperienceArt";
import type { PlacePhotoId } from "@/components/illustrations/PlacePhoto";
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
    photo?: PlacePhotoId;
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
      "Find the Cubs store inside Sloan Park’s Right Field Gate, with game-day shopping advice and tips for bringing an autograph item.",
    answer: "The ballpark store is inside Right Field Gate.",
    sections: [
      {
        title: "Shopping during a game",
        body: "Head to Right Field Gate for the ballpark store. Ask the store about a particular jersey, size or collectible.",
        link: { href: "/sloan-park#layout", label: "Ballpark gates" },
      },
      {
        title: "Visiting without a game ticket",
        body: "Contact the store for non-game-day hours and entry arrangements before making a separate trip.",
        link: {
          href: "https://www.mlb.com/cubs/sloan-park/guide",
          label: "Official visitor guide",
        },
      },
    ],
    faqs: [
      {
        q: "Should I buy something for an autograph?",
        a: "Bring an item and a pen from home if you want to try for an autograph before entering the ballpark. You won’t need to fit a store stop into the morning.",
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
        body: "Coffee and breakfast next to Sloan Park, inside Courtyard Mesa at Wrigleyville West.",
        link: {
          href: "https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/dining/",
          label: "Bistro menu & hours",
        },
      },
      {
        title: "Dinner · Sheraton’s Stats Sports Grill",
        body: "Opens at 5 p.m. Plan on an evening meal; an afternoon game can finish before dinner service starts.",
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
        a: "Ask the restaurant about patio seating with a dog. A pet-friendly hotel does not automatically allow pets in dining or pool areas.",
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
    title: "Beyond baseball",
    description:
      "Things to do near Sloan Park: Riverview Park’s playground and splash pad, lake walks, and other Cactus League ballparks.",
    sections: [
      {
        title: "Riverview Park",
        photo: "park",
        body: "Lake paths, a shaded playground, climbing structures and a seasonal splash pad, next to Sloan Park.",
        link: {
          href: "https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Riverview-Park",
          label: "Park hours & facilities",
        },
      },
      {
        title: "Rio Salado Pathway",
        photo: "tempe-lake",
        body: "Walk toward Tempe Town Lake for a longer outing. Bring water and allow time for the return walk.",
        link: { href: "/neighborhood", label: "Around Sloan Park" },
      },
      {
        title: "Other Cactus League ballparks",
        photo: "hohokam",
        body: "For away games, buy tickets from the home club and allow extra time for game-day traffic.",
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
