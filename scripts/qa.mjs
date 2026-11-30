// Automated QA against a running server: accessibility (axe-core, WCAG 2.x A/AA),
// one <h1> per page, internal link integrity, and keyboard access to the map.
// Usage: node scripts/qa.mjs [baseUrl]   (e.g. after `npm run build && npm start`)
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";

const base = process.argv[2] || "http://localhost:3000";
const pages = ["/my-trip", "/experiences", "/do-you-need-a-car", "/where-to-stay", "/watch-practice", "/autographs", "/gear", "/food-and-drink", "/beyond-baseball", "/spring-training-with-a-dog", "/", "/neighborhood", "/sloan-park", "/spring-training", "/spring-training/2027", "/plan-your-visit", "/history", "/about", "/sources", "/legal"];
const axeSource = await readFile(new URL("../node_modules/axe-core/axe.min.js", import.meta.url), "utf8");

const browser = await chromium.launch();
let failures = 0;
const internal = new Set();

for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  for (const path of pages) {
    const res = await page.goto(base + path, { waitUntil: "networkidle" });
    if (res.status() !== 200) { console.log(`✗ ${path} returned ${res.status()}`); failures++; }
    await page.addScriptTag({ content: axeSource });
    const result = await page.evaluate(async () =>
      axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] } }),
    );
    const serious = result.violations.filter((v) => ["serious", "critical"].includes(v.impact));
    const minor = result.violations.filter((v) => !["serious", "critical"].includes(v.impact));
    const h1 = await page.locator("h1").count();
    const label = `${path} @${w}px`;
    if (serious.length || h1 !== 1) failures++;
    console.log(`${serious.length || h1 !== 1 ? "✗" : "✓"} ${label}: ${serious.length} serious/critical, ${minor.length} minor axe issues, ${h1} h1`);
    for (const v of [...serious, ...minor]) console.log(`    [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length}) e.g. ${v.nodes[0]?.target}`);
    const badExternal = await page.locator("a[href]").evaluateAll(as => as.filter(a => /^https?:/.test(a.href) && new URL(a.href).origin !== location.origin && (a.target !== "_blank" || !a.relList.contains("noopener") || !a.relList.contains("noreferrer"))).map(a=>a.href));
    if (badExternal.length) { console.log(`✗ external links missing new-tab protection: ${badExternal.join(", ")}`); failures++; }
    if (w === 1440) {
      for (const href of await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")))) {
        if (href.startsWith("/") && !/\.(ics|txt|xml|png|svg|pdf)$/.test(href.split("#")[0])) internal.add(href.split("#")[0] || "/");
        if (href.startsWith("#")) {
          const exists = await page.locator(`[id="${href.slice(1)}"]`).count();
          if (!exists) { console.log(`    ✗ broken in-page anchor ${href} on ${path}`); failures++; }
        }
      }
      for (const href of await page.$$eval("a[href*='#']", (as) => as.map((a) => a.getAttribute("href")).filter((h) => h.startsWith("/") && h.includes("#")))) {
        internal.add(href);
      }
    }
  }
  await page.close();
}

// Internal links (including cross-page anchors)
const page = await browser.newPage();
for (const href of internal) {
  const [p, hash] = href.split("#");
  const res = await page.goto(base + (p || "/"), { waitUntil: "domcontentloaded" });
  let ok = res.status() === 200;
  if (ok && hash) ok = (await page.locator(`[id="${hash}"]`).count()) > 0;
  if (!ok) { console.log(`✗ internal link ${href} (${res.status()})`); failures++; }
}
console.log(`Checked ${internal.size} internal links.`);

// Keyboard: map pins are reachable and activate the detail panel.
await page.goto(base + "/neighborhood", { waitUntil: "networkidle" });
const pin = page.getByRole("button", { name: /Courtyard Mesa/ });
await pin.focus();
await page.keyboard.press("Enter");
const panelText = await page.locator("[aria-live=polite]").first().innerText();
const kbOk = panelText.includes("Courtyard Mesa at Wrigleyville West");
console.log(`${kbOk ? "✓" : "✗"} keyboard: map pin opens detail panel`);
if (!kbOk) failures++;

await browser.close();
console.log(failures ? `\n${failures} problem(s) found.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
