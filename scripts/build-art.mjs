// Render the current destination branding. Requires a running development server.
// npm run art -- http://localhost:3000
import { chromium } from "playwright";
const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await page.goto(base + "/og-card", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page
    .locator("#og")
    .screenshot({ path: "public/og/wrigleyville-west.png" });
  const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await icon.setContent(
    `<html><body style="margin:0;background:#faf8f0;display:grid;place-items:center;height:180px"><img src="${base}/icon.svg" width="150" height="150"></body></html>`,
  );
  await icon.locator("img").evaluate((img) => img.decode());
  await icon.screenshot({ path: "src/app/apple-icon.png" });
  console.log("Updated social sharing artwork and touch icon.");
} finally {
  await browser.close();
}
