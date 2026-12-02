import type { MetadataRoute } from "next";
import { guidePages } from "@/data/guide-pages";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return guidePages.map((page) => ({
    url: `${site.url}${page.path === "/" ? "" : page.path}`,
    lastModified: new Date(`${page.lastModified}T12:00:00Z`),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    ...(page.image ? { images: [`${site.url}${page.image.url}`] } : {}),
  }));
}
