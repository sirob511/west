// Away-game travel guide: content, geographic references and two-way selection.
// node scripts/qa-away-games.mjs http://localhost:3000
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://localhost:3000";
const routes = JSON.parse(await readFile(new URL("../src/data/routes.json", import.meta.url)));
const map = JSON.parse(await readFile(new URL("../src/data/away-map.json", import.meta.url)));
const parks = routes.cactusParks.filter(p => p.id !== "venue-4629").sort((a, b) => routes.driving[a.id].minutes - routes.driving[b.id].minutes);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 950 });
    await page.goto(`${base}/spring-training`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator("main h1").innerText(), "Away games from Sloan Park");
    assert.equal(await page.locator(".away-park:visible").count(), 9);
    assert.equal(await page.locator(".away-pin:visible").count(), 9);
    assert.match(await page.locator(".away-travel-note").innerText(), /Sloan Park.*without traffic/s);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Page overflows at ${width}px`);
    for (const [i, park] of parks.entries()) {
      const entry = page.locator(".away-park").nth(i);
      assert.match(await entry.locator(".away-drive").innerText(), new RegExp(`^${routes.driving[park.id].minutes} min`));
      for (const team of park.teams) assert((await entry.locator("h2").innerText()).includes(team));
      assert.equal(await entry.locator("h2 .away-team-logo").count(), park.teams.length);
      assert.equal(await entry.locator("a").count(), 1, "Only driving directions belong on each card");
      const pin = page.locator(".away-pin").nth(i);
      const position = await pin.evaluate(el => ({ x: parseFloat(el.style.left), y: parseFloat(el.style.top) }));
      assert.deepEqual(position, map.places[park.id]);
      const url = new URL(await entry.locator('.away-park-links a').first().getAttribute("href"));
      assert.equal(url.searchParams.get("travelmode"), "driving");
      assert.match(url.searchParams.get("origin"), /Sloan Park/);
      assert(url.searchParams.get("destination").includes(await entry.locator(".away-address").innerText()));
    }
    const markers = await page.locator(".away-pin,.away-origin").evaluateAll(els => els.map(el => { const r = el.getBoundingClientRect(); return { x:r.x, y:r.y, width:r.width, height:r.height }; }));
    for (let i = 0; i < markers.length; i++) for (let j = i + 1; j < markers.length; j++) {
      const a = markers[i], b = markers[j];
      assert(!(a.x < b.x+b.width && a.x+a.width > b.x && a.y < b.y+b.height && a.y+a.height > b.y), `Map markers overlap at ${width}px: ${i}/${j}`);
    }
    const labels = await page.locator(".away-city").evaluateAll(els => els.map(el => { const r = el.getBoundingClientRect(); return { text:el.textContent,x:r.x,y:r.y,width:r.width,height:r.height }; }));
    for (const label of labels) for (const pin of markers) {
      assert(!(label.x < pin.x+pin.width && label.x+label.width > pin.x && label.y < pin.y+pin.height && label.y+label.height > pin.y), `Map label ${label.text} overlaps a marker at ${width}px`);
    }
    await page.screenshot({ path: `/tmp/away-games-${width}.png`, fullPage: true });
    console.log(`Nine parks, verified estimates/positions/directions, no overlap or overflow: ${width}px`);
  }
  await page.setViewportSize({ width: 1440, height: 950 });
  await page.goto(`${base}/spring-training`, { waitUntil: "networkidle" });
  const pins = page.locator(".away-pin");
  const cards = page.locator(".away-park");
  const y = await page.evaluate(() => scrollY);
  await pins.nth(8).click();
  assert.equal(await cards.nth(8).getAttribute("data-active"), "true");
  assert.equal(await page.evaluate(() => scrollY), y, "Pin selection must not scroll");
  await page.keyboard.press("Home");
  assert.equal(await pins.first().getAttribute("aria-pressed"), "true");
  await page.keyboard.press("ArrowRight");
  assert.equal(await pins.nth(1).getAttribute("aria-pressed"), "true");
  await cards.nth(4).scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => scrollY);
  await cards.nth(4).locator(".away-card-select").click({ position: { x: 5, y: 5 } });
  assert.equal(await pins.nth(4).getAttribute("aria-pressed"), "true");
  assert.equal(await page.evaluate(() => scrollY), before, "Card selection must not scroll");
  assert.equal(await page.locator(".away-park:visible").count(), 9);
  await page.addScriptTag({ content: await readFile(new URL("../node_modules/axe-core/axe.min.js", import.meta.url), "utf8") });
  const violations = await page.evaluate(async () => (await axe.run("main", { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] } })).violations.map(v => ({ id:v.id, nodes:v.nodes.map(n=>n.target) })));
  assert.deepEqual(violations, [], "Accessibility violations");
  const brokenLinks = await page.locator('main a[target="_blank"]').evaluateAll(links => links.filter(a => !a.relList.contains("noopener") || !a.relList.contains("noreferrer") || !a.textContent.includes("opens in a new tab")).map(a => a.href));
  assert.deepEqual(brokenLinks, []);
  await page.goto(`${base}/autographs`);
  await page.locator(".menu-toggle").click();
  await page.getByRole("navigation", { name: "All pages", exact: true }).getByRole("link", { name: "Away-game ballparks", exact: true }).click();
  await page.waitForURL(`${base}/spring-training`);
  const staticPage = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await staticPage.goto(`${base}/spring-training`);
  assert.equal(await staticPage.locator(".away-park:visible").count(), 9);
  assert.equal(await staticPage.locator(".away-static-pin:visible").count(), 9);
  assert.equal(await staticPage.locator(".away-pin:visible,.away-card-select:visible").count(), 0);
  assert.equal(await staticPage.locator(".away-park-links a:visible").count(), 9);
  assert.deepEqual(errors, []);
  console.log("Two-way selection, keyboard, accessibility, navigation and no-JavaScript reading passed.");
} finally { await browser.close(); }
