import { experiences } from "./experiences";

export const site = {
  name: "Wrigleyville West",
  domain: "wrigleyvillewest.org",
  url: "https://wrigleyvillewest.org",
  tagline: "Chicago baseball. Arizona sunshine.",
  description:
    "An independent illustrated guide to Cubs spring training in Mesa, Arizona. Discover Sloan Park, watch practice, try for an autograph and explore Wrigleyville West.",
  disclosure:
    "WrigleyvilleWest.org is an independent visitor guide to Wrigleyville West in Mesa, Arizona. This website is not affiliated with, sponsored by, or endorsed by the Chicago Cubs, Major League Baseball, or Sloan Park.",
  lastReviewed: "2026-11-30",
  contactEmail: null as string | null, // Set before launch; see docs/LAUNCH-CHECKLIST.md
};

const homeLink = { href: "/", label: "Home" };
const scheduleLink = { href: "/spring-training/2027", label: "2027 dates" };

export const nav = [
  homeLink,
  { href: "/sloan-park", label: "Sloan Park" },
  scheduleLink,
];

export type NavLink = { href: string; label: string };

export const menuShortcuts: NavLink[] = [homeLink, scheduleLink, { href: "/spring-training/spring-breakout", label: "Spring Breakout" }];

export const menuGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "At the ballpark",
    links: experiences.slice(0, 4).map(({ href, title }) => ({ href, label: title })),
  },
  {
    title: "Around the park",
    links: [
      ...experiences.slice(4, 6).map(({ href, title }) => ({ href, label: title })),
      { href: "/beyond-baseball", label: "Beyond baseball" },
      { href: "/neighborhood", label: "Wrigleyville West map" },
    ],
  },
  {
    title: "Your visit",
    links: [
      { href: "/do-you-need-a-car", label: "Do I need a rental car?" },
      { href: "/spring-training-with-a-dog", label: "Visit with a dog" },
      { href: "/plan-your-visit", label: "Visitor essentials" },
      { href: "/spring-training", label: "Away-game ballparks" },
      { href: "/spring-training/2027/updates", label: "Spring training status" },
    ],
  },
];

export const menuAboutLinks: NavLink[] = [
  { href: "/history", label: "History" },
  { href: "/about", label: "About & independence" },
  { href: "/sources", label: "Sources & credits" },
  { href: "/legal", label: "Privacy & legal" },
];

export const formatChecked = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
