import type { ExperienceId } from "./experiences";
import type { ArtObject } from "@/components/illustrations/ExperienceArt";
type Guide = {
  id: ExperienceId;
  object: ArtObject;
  label: string;
  title: string;
  description: string;
  answer: string;
  fit: string;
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
    title: "Start on the backfields. Keep the morning open.",
    description:
      "Where to watch Cubs spring training practice, what to check before going, and how to fit a flexible backfields visit around your Sloan Park game.",
    answer:
      "Head to the public practice fields west of Sloan Park after checking the club’s current access information. It’s a chance to enjoy the everyday rhythm of spring training, with no promise of a particular player or workout.",
    fit: "Save practice as a flexible morning option. If access is closed or little is happening, switch to breakfast or a park walk.",
    sections: [
      {
        title: "Know which fields you’re heading for",
        body: "The main fields are just west of Sloan Park; public fields 3–6 are farther west. Use the neighborhood map to orient yourself, then follow current signs and staff directions. The performance center itself is a private facility.",
        link: {
          href: "/neighborhood#place-practice-west",
          label: "Find the practice fields",
        },
      },
      {
        title: "Check access before setting an alarm",
        body: "2027 workout times and access have not been announced. Previous-season practice guidance is background, not a confirmed appointment for your trip.",
        link: {
          href: "https://www.mlb.com/cubs/sloan-park/schedule/practice",
          label: "Check the official practice information",
        },
      },
      {
        title: "Make it a morning, not a mission",
        body: "Bring water and sun protection, choose a manageable walking route, and leave time to get ready for your game. With children, agree on a stopping time before you arrive.",
        link: { href: "/autographs", label: "Plan an autograph opportunity" },
      },
    ],
    faqs: [
      {
        q: "Can we watch practice every day?",
        a: "Daily public access is not confirmed for 2027. Check the club’s current information before going; the game schedule alone does not tell you whether workouts are accessible.",
      },
      {
        q: "Will we see a particular player?",
        a: "There is no guarantee. Player assignments and activity change. Treat seeing a favorite player as a bonus.",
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
    title: "Bring a ball. Leave room for a little luck.",
    description:
      "Where fans have found Cubs autograph opportunities near Sloan Park, what children should bring, and how to plan without a promise of signatures.",
    answer:
      "Try around the practice visit or your ballpark arrival, with one item and a pen ready. Start with the fan-reported spots below, follow current staff directions, and keep the day enjoyable whether anyone signs or not.",
    fit: "Save an optional autograph stop alongside practice or your game. Pick a waiting limit with your family; don’t build the whole vacation around a signature.",
    sections: [
      {
        title: "With children: check the Field 1 arrangements",
        body: "A 2026 visitor report describes an autograph area for children 12 and under near Field 1 and the Red Lot. This is not a confirmed 2027 offer. Ask staff whether the area is operating before waiting there.",
        link: {
          href: "/neighborhood#place-practice-main",
          label: "Orient yourself around Field 1",
        },
      },
      {
        title: "Another reported opportunity: Home Plate Gate",
        body: "Fans have reported occasional signatures by the player walkway near Home Plate Gate. It is not a scheduled signing. Stay in public areas, keep the walkway clear, and respect anyone who keeps moving.",
        link: {
          href: "/sloan-park#layout",
          label: "Find your way around the gates",
        },
      },
      {
        title: "Keep the moment simple",
        body: "Bring one chosen item and a suitable pen, with both easy to reach. Don’t block other visitors, call players away from work, or enter a restricted area. A quick thank-you is enough if the opportunity comes.",
      },
    ],
    faqs: [
      {
        q: "Is the children’s autograph area confirmed for 2027?",
        a: "No. The Field 1 information is a 2026 visitor report. Confirm current arrangements and age rules before making it part of your day.",
      },
      {
        q: "Are autographs guaranteed if we arrive early?",
        a: "No. There is no arrival time that guarantees a signature. Players may sign briefly, take a different route, or not stop.",
      },
    ],
    sources: [
      {
        href: "https://www.bleedcubbieblue.com/chicago-cubs-spring-training/201926/2026-arizona-spring-training-visitors-guide",
        label: "2026 first-hand visitor report",
      },
      {
        href: "https://www.springtrainingconnection.com/autographs/cubs.html",
        label: "Autograph location background (undated)",
      },
    ],
  },
  gear: {
    id: "gear",
    object: "gear",
    label: "Bring home Cubs gear",
    title: "Make the souvenir part of your game day.",
    description:
      "Plan a Cubs souvenir stop at Sloan Park: where the ballpark store is, access to check, and how to shop without a wasted trip.",
    answer:
      "Start with the ballpark store inside Right Field Gate. Fit shopping into your Sloan Park visit; check current hours and entry arrangements before making a separate trip.",
    fit: "Save a souvenir stop for your ballpark day, with a budget and a little room in your bag.",
    sections: [
      {
        title: "Find the store before you start wandering",
        body: "The store is inside Right Field Gate. Check the gate plan before arriving, especially if your seats or group meeting point are elsewhere.",
        link: { href: "/sloan-park#layout", label: "See the ballpark layout" },
      },
      {
        title: "Check access if you don’t have a game ticket",
        body: "We don’t have confirmed 2027 store hours or non-game-day entry arrangements. Check directly before traveling just to shop. A store being inside the complex does not mean it is always accessible.",
        link: {
          href: "https://www.mlb.com/cubs/sloan-park/guide",
          label: "Open the official visitor guide",
        },
      },
      {
        title: "Choose the memory before the merchandise",
        body: "Set a budget with children before browsing. If you hope for an autograph, bring an item from home or check the store first; no particular jersey, size or collectible is guaranteed to be in stock.",
        link: { href: "/autographs", label: "What to bring for autographs" },
      },
    ],
    faqs: [
      {
        q: "Can we shop without attending a game?",
        a: "Check current store hours and entry arrangements directly. We have not confirmed 2027 non-game-day access.",
      },
      {
        q: "Does the store have exclusive items or a specific size?",
        a: "We haven’t verified inventory. Ask the store before making a special trip for a particular item.",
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
    label: "Where to eat & drink",
    title: "Coffee before baseball. Dinner without the scramble.",
    description:
      "Plan meals around Cubs spring training: Courtyard Bistro for breakfast, Sheraton Stats for dinner, and more choice at Mesa Riverview.",
    answer:
      "Keep game-day meals close. Start with the Courtyard Bistro for breakfast and coffee, consider Sheraton’s Stats for dinner, and use Mesa Riverview when you want more choice.",
    fit: "Choose a breakfast and a dinner around your game. Leave a snack option for the gap between the final out and restaurant opening time.",
    sections: [
      {
        title: "Before practice: Courtyard Bistro",
        body: "The Bistro is a nearby starting point for breakfast and coffee. Check its serving hours against your morning plans and whether your room rate includes breakfast.",
        link: {
          href: "https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/dining/",
          label: "Bistro menu & hours",
        },
      },
      {
        title: "For dinner: Sheraton’s Stats Sports Grill",
        body: "The hotel’s current dining page lists Stats opening at 5 p.m. Treat it as a dinner option and confirm hours for your visit; an afternoon game may finish before the restaurant opens.",
        link: {
          href: "https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/dining/",
          label: "Stats dining details",
        },
      },
      {
        title: "More choice: Mesa Riverview",
        body: "The shopping district is about a 20-minute walk east of Sloan Park, depending on your restaurant. Choose a destination before setting out, especially with children after a sunny afternoon.",
        link: {
          href: "/neighborhood#place-mesa-riverview",
          label: "See Mesa Riverview on the map",
        },
      },
    ],
    faqs: [
      {
        q: "Can we walk somewhere to eat?",
        a: "The two nearby hotels have dining options; Mesa Riverview gives you a wider choice roughly 20 minutes on foot from Sloan Park. Check the actual restaurant, hours and route.",
      },
      {
        q: "Can our dog join us on a patio?",
        a: "Ask the individual restaurant before making plans. A hotel accepting pets does not mean its restaurant or pool area accepts dogs.",
      },
    ],
    sources: [
      {
        href: "https://www.marriott.com/en-us/hotels/phxce-courtyard-mesa-at-wrigleyville-west/dining/",
        label: "Courtyard official dining",
      },
      {
        href: "https://www.marriott.com/en-us/hotels/phxww-sheraton-mesa-hotel-at-wrigleyville-west/dining/",
        label: "Sheraton official dining",
      },
    ],
  },
  "beyond-baseball": {
    id: "family",
    object: "transport",
    label: "Between games in Wrigleyville West",
    title: "Keep one afternoon for simply being here.",
    description:
      "Things to do around Sloan Park between Cubs games: Riverview Park, lake walks, family breaks and another Cactus League ballpark.",
    answer:
      "Start with neighboring Riverview Park. Its lake paths, shaded playground and seasonal splash pad give everyone a change of pace without making a second big journey.",
    fit: "Save some park time between baseball outings. With kids, one main outing plus a relaxed break can be plenty.",
    sections: [
      {
        title: "With children: start at Riverview Park",
        body: "The shaded playground and climbing structures offer a different kind of play. Check the city’s current splash-pad hours and closures before promising water time; availability changes seasonally.",
        link: {
          href: "https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Riverview-Park",
          label: "Park hours & facilities",
        },
      },
      {
        title: "For a walk: follow the lake paths",
        body: "Choose a short loop that suits your people. For a longer outing, the Rio Salado Pathway connects the area toward Tempe Town Lake. Plan the distance, water and return journey before committing to the whole route.",
        link: { href: "/neighborhood", label: "Explore the neighborhood map" },
      },
      {
        title: "For more baseball: choose one other park",
        body: "A second Cactus League venue can make a great outing, but it changes the transport plan. Check its schedule and tickets directly, then allow for the trip there and back.",
        link: {
          href: "/spring-training#cactus-league",
          label: "Compare other ballparks & driving estimates",
        },
      },
    ],
    faqs: [
      {
        q: "Is Riverview Park an easy addition to a Cubs trip?",
        a: "Yes. It sits beside the Sloan Park area and works well as a separate morning or afternoon outing. Check the exact walk from your hotel and the facilities you want to use.",
      },
      {
        q: "Should we book an activity for every free hour?",
        a: "Our recommendation is to leave gaps. Travel, sunshine, game finishes and your group’s energy all affect what feels enjoyable on the day.",
      },
    ],
    sources: [
      {
        href: "https://www.mesaaz.gov/Activities-Culture/Parks-Recreation-and-Community-Facilities/Parks-Facilities/Riverview-Park",
        label: "City of Mesa: Riverview Park",
      },
    ],
  },
};
