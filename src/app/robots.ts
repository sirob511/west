import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { isProductionDeployment } from "@/lib/meta";

// Block preview crawling, alongside the layout's noindex metadata.
export default function robots(): MetadataRoute.Robots {
  if (!isProductionDeployment) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
