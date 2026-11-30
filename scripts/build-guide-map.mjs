// Reproduce the two-page A3 destination map from the same geographic data as the site.
// Requires a running local server: npm run map:pdf -- http://localhost:3000
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1600, height: 1200 },
  });
  const response = await page.goto(base + "/neighborhood/print", {
    waitUntil: "networkidle",
  });
  if (response.status() !== 200)
    throw new Error("Map page failed: " + response.status());
  await page.evaluate(() => document.fonts.ready);
  await mkdir("public/downloads", { recursive: true });
  await page.pdf({
    path: "public/downloads/wrigleyville-west-map.pdf",
    format: "A3",
    landscape: true,
    printBackground: true,
    margin: { top: "12mm", right: "15mm", bottom: "12mm", left: "15mm" },
    tagged: true,
    outline: true,
  });
  console.log(
    "Created public/downloads/wrigleyville-west-map.pdf (A3 landscape, map + facilities key).",
  );
} finally {
  await browser.close();
}
