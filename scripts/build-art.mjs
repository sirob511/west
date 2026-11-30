// Renders brand artwork from the React sources (needs the dev server running):
//  - public/illustrations/hero-panorama.svg  (static file served via <img>: no hydration cost)
//  - public/og/wrigleyville-west.png         (social sharing image)
//  - src/app/apple-icon.png                  (touch icon)
// Usage: npm run dev, then node scripts/build-art.mjs [baseUrl]
import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";

const base = process.argv[2] || "http://localhost:3000";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(`${base}/og-card`, { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);

// 1. Hero panorama as a standalone SVG.
let svg = await p.locator('#og svg[aria-labelledby="hero-title hero-desc"]').evaluate((el) => el.outerHTML);
svg = svg
  .replace(/^<svg /, '<svg xmlns="http://www.w3.org/2000/svg" ')
  .replace(/ class="[^"]*"/, "")
  .replace(
    /<defs>/,
    `<style>@media (prefers-reduced-motion: no-preference){.sun-glow{animation:g 6s ease-in-out infinite alternate}@keyframes g{from{opacity:.55}to{opacity:.85}}}</style><defs>`,
  );
await writeFile("public/illustrations/hero-panorama.svg", svg);

// 2. Social image.
await p.locator("#og").screenshot({ path: "public/og/wrigleyville-west.png" });

// 3. Touch icon.
const icon = await b.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(`<html><body style="margin:0;background:#fbf4e4;display:grid;place-items:center;height:180px"><img src="${base}/icon.svg" width="150" height="150"></body></html>`);
await icon.waitForTimeout(300);
await icon.screenshot({ path: "src/app/apple-icon.png" });
await b.close();
console.log(`hero-panorama.svg ${(svg.length / 1024).toFixed(0)} KB, OG image and apple icon written.`);
