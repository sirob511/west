// Dev helper: screenshot a URL or local file. node scripts/shot.mjs <url> <out.png> [width] [height] [fullPage]
import { chromium } from "playwright";
const [url, out, w = "1440", h = "900", full = "0"] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto(url, { waitUntil: "networkidle" });
await p.waitForTimeout(400);
await p.screenshot({ path: out, fullPage: full === "1" });
await b.close();
