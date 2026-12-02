import { guides } from "@/data/experience-guides";
import { springStatus } from "@/data/spring-status";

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
    title: "An Illustrated Guide to Cubs Spring Training",
    description: "Watch the Cubs, explore the practice fields, try for an autograph and stay near Sloan Park. An independent illustrated guide to spring training in Mesa, Arizona.",
    lastModified: "2026-12-02",
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    path: "/sloan-park",
    title: "Sloan Park: Map, Seats, Shade & Visitor Guide",
    description: "Find your seats, entrance and useful facilities on an illustrated Sloan Park map. Practical advice on shade, parking and what to bring to Cubs spring training.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/watch-practice",
    title: "Yes, You Can Watch Cubs Practice | Sloan Park Field Guide",
    description: "Find the public practice fields west of Sloan Park, see the illustrated map, and check the Cubs’ workout schedule before you go.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/autographs",
    title: "Cubs Spring Training Autographs: Where & When",
    description: "Find the Field 1 children’s autograph area and Home Plate Gate near Sloan Park on a street-labeled map, with timing and access advice for Cubs spring training.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/gear",
    title: "Cubs Gear at Sloan Park",
    description: guides["gear"].description,
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/where-to-stay",
    title: "Where to Stay for Cubs Spring Training: Two Walkable Sloan Park Hotels",
    description: "Walk to Cubs spring training from Courtyard or Sheraton at Wrigleyville West. Compare pools, meals, pet policies and nearby park access.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/food-and-drink",
    title: "Food & Drink Near Sloan Park",
    description: guides["food-and-drink"].description,
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/beyond-baseball",
    title: "Beyond Baseball: Things to Do Near Sloan Park",
    description: guides["beyond-baseball"].description,
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/neighborhood",
    title: "Wrigleyville West Map: Sloan Park, Practice Fields & Hotels",
    description: "A street-labeled map of Wrigleyville West in Mesa: Sloan Park, Cubs practice fields, nearby hotels and Riverview Park, with links to each visitor guide.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/spring-training",
    title: "Away-Game Ballparks & Drive Times from Sloan Park",
    description: "Follow the Cubs around the Cactus League: nine away-game ballparks, their teams, an illustrated Valley map and estimated driving times from Sloan Park in Mesa.",
    lastModified: "2026-12-02",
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
    title: "2027 Cubs Spring Training Schedule & Dates",
    description: "Cubs spring training games start Feb. 19, 2027. The first Sloan Park home game is Feb. 20 vs. the Reds. See the schedule, Arizona start times and lockout status.",
    lastModified: "2026-12-02",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/spring-training/2027/updates",
    title: "Is 2027 Spring Training Happening? MLB Lockout Updates",
    description: `${springStatus.summary} Latest verified status and Cubs dates. Updated ${springStatus.checkedLabel}.`,
    lastModified: springStatus.checked,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/plan-your-visit",
    title: "Visitor Essentials | Cubs Spring Training in Mesa",
    description: "Answers to common Sloan Park visitor questions: rental cars, nearby hotels, airports, food, family outings, dogs, packing and accessibility.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/do-you-need-a-car",
    title: "Do I need a rental car for Cubs spring training?",
    description: "Stay near Sloan Park and walk to Cubs baseball. Compare airport rides, when a rental helps, and a $12–$20 game-day parking budget based on 2026 prices.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/spring-training-with-a-dog",
    title: "Cubs Spring Training With a Dog: Hotels & Sloan Park Rules",
    description: "Dogs can join your Mesa trip, but pets cannot enter Sloan Park. Find nearby dog-friendly hotels, current pet fees, game-time care tips and Riverview Park walks.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/history",
    title: "The Story of Wrigleyville West — How Baseball Came to Mesa",
    description: "From the first spring in Mesa to Sloan Park and its neighborhood: the story behind Wrigleyville West.",
    lastModified: "2026-12-02",
    changeFrequency: "yearly",
    priority: 0.6,
  },
  {
    path: "/about",
    title: "About This Independent Guide",
    description: "WrigleyvilleWest.org is an independent, illustrated visitor guide to Wrigleyville West in Mesa, Arizona. Read how we research and verify facts, how we make the illustrations, and how corrections work.",
    lastModified: "2026-12-02",
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    path: "/sources",
    title: "Sources & Credits",
    description: "Official sources behind the guide’s visitor advice, plus photograph, watercolor illustration and map credits.",
    lastModified: "2026-12-02",
    changeFrequency: "monthly",
    priority: 0.4,
  },
  {
    path: "/legal",
    title: "Privacy, Terms & Attribution",
    description: "Privacy notice, terms of use, trademark notice and data attribution for WrigleyvilleWest.org.",
    lastModified: "2026-12-02",
    changeFrequency: "yearly",
    priority: 0.2,
  },
];
