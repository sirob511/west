import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Only the production deployment is indexable. Vercel preview deployments
// (VERCEL_ENV=preview) are blocked so they never compete with the real site.
export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  if (!isProduction) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
