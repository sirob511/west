import type { Metadata } from "next";

export const OG_IMAGE = {
  url: "/og/wrigleyville-west.png",
  width: 1200,
  height: 630,
  alt: "Wrigleyville West, an independent destination guide and trip planner: Your Cubs spring. A vacation to remember.",
};

/**
 * Complete per-page metadata. Next.js merges metadata shallowly, so a page that sets
 * `openGraph` must repeat the shared fields (images, siteName) or lose them.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: path === "/" ? "website" : "article",
      siteName: "Wrigleyville West",
      locale: "en_US",
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
