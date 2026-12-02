import type { MetadataRoute } from "next";
import { springStatus } from "@/data/spring-status";
import { site } from "@/data/site";

const routes: {
  path: string;
  priority: number;
  lastModified?: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
}[] = [
  ...[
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
    lastModified: "2026-12-02",
    changeFrequency: "monthly" as const,
  })),
  { path: springStatus.path, lastModified: springStatus.checked, priority: 0.9, changeFrequency: "weekly" },
  { path: "/", lastModified: "2026-12-02", priority: 1, changeFrequency: "weekly" },
  { path: "/neighborhood", lastModified: "2026-12-02", priority: 0.9, changeFrequency: "monthly" },
  { path: "/sloan-park", lastModified: "2026-12-02", priority: 0.9, changeFrequency: "monthly" },
  { path: "/spring-training", lastModified: "2026-12-02", priority: 0.8, changeFrequency: "monthly" },
  { path: "/spring-training/2027", lastModified: "2026-12-02", priority: 0.9, changeFrequency: "weekly" },
  { path: "/plan-your-visit", lastModified: "2026-12-02", priority: 0.8, changeFrequency: "monthly" },
  { path: "/history", priority: 0.6, changeFrequency: "yearly" },
  { path: "/about", lastModified: "2026-12-02", priority: 0.4, changeFrequency: "yearly" },
  { path: "/sources", lastModified: "2026-12-02", priority: 0.4, changeFrequency: "monthly" },
  { path: "/legal", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Use actual content edit dates, never the build time.
  return routes.map((r) => ({
    url: `${site.url}${r.path === "/" ? "" : r.path}`,
    lastModified: new Date((r.lastModified ?? site.lastReviewed) + "T12:00:00Z"),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
