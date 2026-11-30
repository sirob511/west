export const site = {
  name: "Wrigleyville West",
  domain: "wrigleyvillewest.org",
  url: "https://wrigleyvillewest.org",
  tagline: "Chicago baseball. Arizona sunshine.",
  description:
    "An independent illustrated destination guide and spring training experience planner for Wrigleyville West in Mesa, Arizona. Plan your Cubs vacation: games, practice, autographs, hotels, meals and time together.",
  disclosure:
    "WrigleyvilleWest.org is an independent visitor guide to Wrigleyville West in Mesa, Arizona. This website is not affiliated with, sponsored by, or endorsed by the Chicago Cubs, Major League Baseball, or Sloan Park.",
  lastReviewed: "2026-11-30",
  contactEmail: null as string | null, // Set before launch; see docs/LAUNCH-CHECKLIST.md
};

export const nav = [
  { href: "/sloan-park", label: "Game day" },
  { href: "/experiences", label: "Experiences" },
  { href: "/plan-your-visit", label: "Plan your trip" },
  { href: "/neighborhood", label: "The destination" },
];

export const formatChecked = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
