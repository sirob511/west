export const site = {
  name: "Wrigleyville West",
  domain: "wrigleyvillewest.org",
  url: "https://wrigleyvillewest.org",
  tagline: "Chicago baseball. Arizona sunshine.",
  description:
    "An independent illustrated guide to Wrigleyville West in Mesa, Arizona. Plan your Cubs spring training trip: games, practice, autographs, family outings, hotels and getting around.",
  disclosure:
    "WrigleyvilleWest.org is an independent visitor guide to Wrigleyville West in Mesa, Arizona. This website is not affiliated with, sponsored by, or endorsed by the Chicago Cubs, Major League Baseball, or Sloan Park.",
  lastReviewed: "2026-11-30",
  contactEmail: null as string | null, // Set before launch; see docs/LAUNCH-CHECKLIST.md
};

export const nav = [
  { href: "/plan-your-visit", label: "Plan your trip" },
  { href: "/sloan-park", label: "Sloan Park" },
  { href: "/spring-training", label: "Practice & autographs" },
  { href: "/neighborhood", label: "Explore the area" },
];

export const formatChecked = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
