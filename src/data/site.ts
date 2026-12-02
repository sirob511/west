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

export const mobileNav = [
  homeLink,
  ...experiences.slice(0, 6).map(({ href, title }) => ({ href, label: title })),
  { href: "/spring-training-with-a-dog", label: "Visit with a dog" },
  { href: "/do-you-need-a-car", label: "Do I need a rental car?" },
  { href: "/beyond-baseball", label: "Beyond baseball" },
  scheduleLink,
];

export const formatChecked = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
