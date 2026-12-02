import type { Metadata } from "next";
import { guidePages } from "@/data/guide-pages";

export const isProductionDeployment = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

export const OG_IMAGE = {
  url: "/og/wrigleyville-west.png",
  width: 1200,
  height: 630,
  alt: "Wrigleyville West: an illustrated guide to Cubs spring training in Mesa, Arizona.",
};

/**
 * Complete per-page metadata. Next.js merges metadata shallowly, so a page that sets
 * `openGraph` must repeat the shared fields (images, siteName) or lose them.
 */
export function pageMetadata({ path }: { path: string }): Metadata {
  const page = guidePages.find((page) => page.path === path);
  if (!page) throw new Error(`Missing guide metadata for ${path}`);
  const { title, description } = page;
  const image = page.image ?? OG_IMAGE;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: path === "/" ? "website" : "article",
      siteName: "Wrigleyville West",
      locale: "en_US",
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
