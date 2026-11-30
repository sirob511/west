import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const routes: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
}[] = [
  ...[
    "/my-trip",
    "/experiences",
    "/do-you-need-a-car",
    "/where-to-stay",
    "/watch-practice",
    "/autographs",
    "/gear",
    "/food-and-drink",
    "/beyond-baseball",
    "/spring-training-with-a-dog",
  ].map((path) => ({
    path,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/neighborhood", priority: 0.9, changeFrequency: "monthly" },
  { path: "/sloan-park", priority: 0.9, changeFrequency: "monthly" },
  { path: "/spring-training", priority: 0.8, changeFrequency: "monthly" },
  { path: "/spring-training/2027", priority: 0.9, changeFrequency: "weekly" },
  { path: "/plan-your-visit", priority: 0.8, changeFrequency: "monthly" },
  { path: "/history", priority: 0.6, changeFrequency: "yearly" },
  { path: "/about", priority: 0.4, changeFrequency: "yearly" },
  { path: "/sources", priority: 0.4, changeFrequency: "monthly" },
  { path: "/legal", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified reflects the last editorial review, not the build time.
  const lastModified = new Date(site.lastReviewed + "T12:00:00Z");
  return routes.map((r) => ({
    url: `${site.url}${r.path === "/" ? "" : r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
