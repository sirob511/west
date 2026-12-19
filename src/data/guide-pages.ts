import { guides } from "@/data/experience-guides";
import { springStatus } from "@/data/spring-status";
import { springBreakoutChecked } from "@/data/spring-breakout";

export type GuidePage = {
  path: string;
  title: string;
  description: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
  image?: { url: string; width: number; height: number; alt: string };
};

// Canonical public guides: metadata, sitemap and AI-readable page discovery share
// this catalog. Dates describe substantive edits, never a build or fetch time.
// Utility pages, redirects and calendar downloads are intentionally excluded.
export const guidePages: GuidePage[] = [
  {
    path: "/",
    title: "Cubs Spring Training in Mesa: Plan Your Trip",
    description: "Watch the Cubs, explore the practice fields, try for an autograph and stay near Sloan Park. An independent illustrated guide to spring training in Mesa, Arizona.",
    lastModified: "2026-12-03",
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    path: "/sloan-park",
    title: "Sloan Park in Mesa: Parking, Seating & Shade",
    description: "Find your seats, entrance and useful facilities on an illustrated Sloan Park map. Practical advice on shade, parking and what to bring to Cubs spring training.",
    lastModified: "2026-12-07",
    changeFrequency: "monthly",
    priority: 0.9,
    image: {
      url: "/illustrations/sloan-park-orientation-watercolor.webp",
      width: 1489,
      height: 1056,
      alt: "Watercolor map of Sloan Park in Mesa, showing the ballpark and nearby practice fields.",
    },
  },
  {
    path: "/watch-practice",
    title: "Where to Watch Cubs Spring Training Practice",
    description: "Find the public practice fields west of Sloan Park, see the illustrated map, and check the Cubs’ workout schedule before you go.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/autographs",
    title: "Cubs Spring Training Autographs: Where & When",
    description: "Find the Field 1 children’s autograph area and Home Plate Gate near Sloan Park on a street-labeled map, with timing and access advice for Cubs spring training.",
    lastModified: "2026-12-03",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/gear",
    title: "Where to Buy Cubs Gear at Sloan Park",
    description: guides["gear"].description,
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/where-to-stay",
    title: "Hotels Near Sloan Park in Mesa, AZ | 7 Walkable Stays",
    description: "Compare seven hotels about 5–30 minutes’ walk from Sloan Park, with an illustrated map, walking times, directions and advice for Cubs spring training.",
    lastModified: "2026-12-03",
    changeFrequency: "monthly",
    priority: 0.8,
    image: {
      url: "/illustrations/sloan-neighborhood-landmarks.webp",
      width: 2064,
      height: 762,
      alt: "Watercolor map of Sloan Park, the neighboring Wrigleyville West hotels and Riverview Park.",
    },
  },
  {
    path: "/food-and-drink",
    title: "Where to Eat Near Sloan Park",
    description: guides["food-and-drink"].description,
    lastModified: "2026-12-03",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/beyond-baseball",
    title: "Things to Do Near Sloan Park",
    description: guides["beyond-baseball"].description,
    lastModified: "2026-12-03",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/neighborhood",
    title: "Sloan Park Map: Wrigleyville West",
    description: "A street-labeled map of Wrigleyville West in Mesa: Sloan Park, Cubs practice fields, nearby hotels and Riverview Park, with links to each visitor guide.",
    lastModified: "2026-12-03",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/spring-training",
    title: "Cubs Spring Training Away Games & Drive Times",
    description: "Follow the Cubs around the Cactus League: nine away-game ballparks, their teams, an illustrated Valley map and estimated driving times from Sloan Park in Mesa.",
    lastModified: "2026-12-03",
    changeFrequency: "monthly",
    priority: 0.8,
    image: {
      url: "/illustrations/cactus-league-watercolor.webp",
      width: 1400,
      height: 900,
      alt: "Watercolor map of the Phoenix area, from Mesa and Scottsdale to the West Valley.",
    },
  },
  {
    path: "/spring-training/2027",
    title: "2027 Cubs Spring Training Schedule: Sloan Park Home Games",
    description: "Cubs spring training games start Feb. 19, 2027. The first Sloan Park home game is Feb. 20 vs. the Reds. See the schedule, Arizona start times and lockout status.",
    lastModified: "2026-12-03",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/spring-training/spring-breakout",
    title: "2027 Spring Breakout in Arizona: Schedule & Tickets",
    description: "See the 2027 Arizona Spring Breakout prospect matchups, ballparks and ticket links, including Cubs vs. Angels prospects March 9 at Sloan Park.",
    lastModified: springBreakoutChecked,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/spring-training/2027/updates",
    title: "Is Cubs Spring Training Happening in 2027? Lockout Updates",
    description: "Cubs spring training is still scheduled for 2027, but the MLB lockout could change dates. See the planned Sloan Park opener and what to check before booking.",
    lastModified: springStatus.checked,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/plan-your-visit",
    title: "Cubs Spring Training FAQ: Hotels, Airports & More",
    description: "Answers to common Sloan Park visitor questions: rental cars, nearby hotels, airports, food, family outings, dogs, packing and accessibility.",
    lastModified: "2026-12-03",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/do-you-need-a-car",
    title: "Do I Need a Rental Car for Cubs Spring Training?",
    description: "Stay near Sloan Park and walk to Cubs baseball. Compare airport rides, when a rental helps, and a $12–$20 game-day parking budget based on 2026 prices.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/spring-training-with-a-dog",
    title: "Cubs Spring Training With a Dog: Hotels & Rules",
    description: "Dogs can join your Mesa trip, but pets cannot enter Sloan Park. Find nearby dog-friendly hotels, current pet fees, game-time care tips and Riverview Park walks.",
    lastModified: "2026-12-03",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/history",
    title: "Cubs Spring Training History: From Catalina to Mesa",
    description: "Trace Cubs spring training from Catalina Island to Mesa’s Rendezvous Park, Hohokam Stadium and Sloan Park, with historic photos and key dates.",
    lastModified: "2026-12-03",
    changeFrequency: "yearly",
    priority: 0.6,
  },
  {
    path: "/about",
    title: "How We Research Our Cubs Spring Training Guide",
    description: "How Wrigleyville West verifies Cubs spring training information in Mesa, Arizona: official sources, estimated walking times, image credits and corrections.",
    lastModified: "2026-12-02",
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    path: "/sources",
    title: "Sources & Credits | Wrigleyville West",
    description: "Official sources behind the guide’s visitor advice, plus photograph, watercolor illustration and map credits.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.4,
  },
  {
    path: "/legal",
    title: "Privacy & Terms | Wrigleyville West",
    description: "Privacy notice, terms of use, trademark notice and data attribution for WrigleyvilleWest.org.",
    lastModified: "2026-12-02",
    changeFrequency: "yearly",
    priority: 0.2,
  },
];

export function getGuidePage(path: string): GuidePage {
  const page = guidePages.find((page) => page.path === path);
  if (!page) throw new Error(`Missing guide metadata for ${path}`);
  return page;
}
