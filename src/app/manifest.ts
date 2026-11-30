import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wrigleyville West",
    short_name: "Wrigleyville West",
    description:
      "An independent illustrated guide to the Cubs' spring training neighborhood in Mesa, Arizona.",
    start_url: "/",
    display: "browser",
    background_color: "#faf8f0",
    theme_color: "#faf8f0",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
