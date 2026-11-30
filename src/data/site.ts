export const site = {
  name: "Wrigleyville West",
  domain: "wrigleyvillewest.org",
  url: "https://wrigleyvillewest.org",
  tagline: "Chicago baseball. Arizona sunshine.",
  description:
    "An independent, illustrated visitor guide to Wrigleyville West in Mesa, Arizona, the spring training home of the Chicago Cubs. Covers Sloan Park, the 2027 schedule, practice fields, hotels and getting around.",
  disclosure:
    "WrigleyvilleWest.org is an independent visitor guide to Wrigleyville West in Mesa, Arizona. This website is not affiliated with, sponsored by, or endorsed by the Chicago Cubs, Major League Baseball, or Sloan Park.",
  lastReviewed: "2026-11-30",
  contactEmail: null as string | null, // Set before launch; see docs/LAUNCH-CHECKLIST.md
};

export const nav = [
  { href: "/neighborhood", label: "The Neighborhood" },
  { href: "/sloan-park", label: "Sloan Park" },
  { href: "/spring-training", label: "Spring Training" },
  { href: "/plan-your-visit", label: "Plan Your Visit" },
  { href: "/history", label: "History" },
];

export const formatChecked = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
