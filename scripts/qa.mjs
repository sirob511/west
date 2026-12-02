// Automated QA against a running server: accessibility (axe-core, WCAG 2.x A/AA),
// one <h1> per page, internal link integrity, and keyboard access to the map.
// Usage: node scripts/qa.mjs [baseUrl]   (e.g. after `npm run build && npm start`)
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";

const base = process.argv[2] || "http://localhost:3000";
const pages = ["/my-trip", "/experiences", "/do-you-need-a-car", "/where-to-stay", "/watch-practice", "/autographs", "/gear", "/food-and-drink", "/beyond-baseball", "/spring-training-with-a-dog", "/", "/neighborhood", "/sloan-park", "/spring-training", "/spring-training/2027", "/spring-training/2027/updates", "/plan-your-visit", "/history", "/about", "/sources", "/legal"];
const homeAliases = new Set(["/my-trip", "/experiences"]);
const axeSource = await readFile(new URL("../node_modules/axe-core/axe.min.js", import.meta.url), "utf8");

const browser = await chromium.launch();
let failures = 0;
const internal = new Set();
const titles = new Map();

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
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    const expectedCanonical = "https://wrigleyvillewest.org" + (path === "/" || homeAliases.has(path) ? "" : path);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    const title = await page.title();
    if (canonical?.replace(/\/$/, "") !== expectedCanonical || !description || !title) {
      console.log(`✗ metadata incomplete or canonical incorrect on ${path}`); failures++;
    }
    if (w === 1440 && !homeAliases.has(path)) {
      if (titles.has(title)) { console.log(`✗ duplicate title on ${path} and ${titles.get(title)}`); failures++; }
      titles.set(title, path);
    }
    for (const raw of await page.locator('script[type="application/ld+json"]').allTextContents()) {
      try { JSON.parse(raw); } catch { console.log(`✗ invalid JSON-LD on ${path}`); failures++; }
    }
    if (path === "/") {
      const activityButtons = page.getByRole("group", { name: "Choose an activity", exact: true }).getByRole("button");
      if (await activityButtons.count() !== 6 || await page.locator("main .orientation-map").count() !== 1 || await page.locator("main .home-area").count() !== 0) {
        console.log("✗ home must offer six activity choices beside one shared map"); failures++;
      }
    }
    const label = `${path} @${w}px`;
    if (serious.length || h1 !== 1) failures++;
    console.log(`${serious.length || h1 !== 1 ? "✗" : "✓"} ${label}: ${serious.length} serious/critical, ${minor.length} minor axe issues, ${h1} h1`);
    for (const v of [...serious, ...minor]) console.log(`    [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length}) e.g. ${v.nodes[0]?.target}`);
    const details = await page.locator("main details").count();
    if (details) { console.log(`✗ ${path} hides main content in ${details} disclosure(s)`); failures++; }
    const facts = page.locator(".map-place-fact");
    if (await facts.count() !== await page.locator(".map-place-fact:visible").count() ||
      await page.locator('.map-place-fact[inert], .map-place-fact[aria-hidden="true"], .map-place-buttons').count()) {
      console.log(`✗ ${path} must expose every map answer without selecting a pin`); failures++;
    }
    const badExternal = await page.locator("main a[href]").evaluateAll(anchors => anchors.filter(a => {
      if (!/^https?:/.test(a.href) || new URL(a.href).origin === location.origin) return false;
      const cue = a.querySelector(".external-link-cue");
      const accessibleText = a.getAttribute("aria-label") || a.textContent;
      const visibleLink = a.getClientRects().length && getComputedStyle(a).visibility !== "hidden";
      const visibleCue = cue && getComputedStyle(cue).display !== "none" && cue.getBoundingClientRect().width > 0;
      return a.target !== "_blank" || !a.relList.contains("noopener") || !a.relList.contains("noreferrer") ||
        !a.title.includes("external site, opens in a new tab") || !accessibleText.includes("external site, opens in a new tab") ||
        !cue || (visibleLink && !visibleCue);
    }).map(a => a.href));
    if (badExternal.length) { console.log(`✗ external links missing protection or a visible/accessible warning: ${badExternal.join(", ")}`); failures++; }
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

const sitemap = await (await page.request.get(base + "/sitemap.xml")).text();
if (!sitemap.includes("/spring-training/2027/updates") || sitemap.includes("/my-trip") || sitemap.includes("/experiences")) {
  console.log("✗ sitemap must include current updates and exclude retired aliases"); failures++;
}

// Keyboard: markers highlight an already visible answer; only explicit links navigate.
await page.goto(base + "/neighborhood", { waitUntil: "networkidle" });
const mapButtons = page.getByRole("group", { name: "Places on the map", exact: true });
for (const [number, label] of [[3, "Sloan Park"], [1, "Fields 3–6"]]) {
  const marker = mapButtons.getByRole("button", { name: `${number} ${label}`, exact: true });
  await marker.focus();
  const before = await page.evaluate(() => scrollY);
  await page.keyboard.press("Enter");
  await page.waitForFunction(text => [...document.querySelectorAll('.map-place-fact[data-active="true"]')].some(fact => fact.querySelector("h2")?.textContent.includes(text)), label);
  const fact = page.locator('.map-place-fact[data-active="true"]');
  const valid = page.url() === base + "/neighborhood" && await fact.isVisible() &&
    await page.locator(".map-place-fact:visible").count() === 5 &&
    await marker.getAttribute("aria-pressed") === "true" &&
    Math.abs(await page.evaluate(() => scrollY) - before) <= 1;
  if (!valid) { console.log(`✗ map marker ${label} must highlight its answer while keeping all answers visible, without navigating or scrolling`); failures++; }
}
await page.locator('.map-place-fact[data-active="true"]').getByRole("link", { name: "Practice times & access", exact: true }).click();
await page.waitForURL(base + "/watch-practice");
console.log("✓ keyboard: all map answers visible; markers highlight and explicit links open the guide");

await browser.close();
console.log(failures ? `\n${failures} problem(s) found.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
