// Hotel map, spillover locations, two-way highlighting and readable HTML fallback.
// npm run qa:hotels -- http://localhost:3100
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = process.argv[2] || "http://localhost:3100";
const walking = JSON.parse(await readFile(new URL("../src/data/hotel-walking.json", import.meta.url)));
const browser = await chromium.launch();
const errors = [];
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${base}/where-to-stay`, { waitUntil: "networkidle" });
    const cards = page.locator('main section[id^="hotel-"]');
    const controls = page.locator(".hotel-map-control");
    assert.equal(await cards.count(), 7);
    assert.equal(await controls.count(), 6);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `No overflow at ${width}`);
    assert(await controls.evaluateAll((elements) => {
      const boxes = elements.map((el) => el.getBoundingClientRect());
      return boxes.every((box, i) => box.width >= 44 && box.height >= 44 && boxes.slice(i + 1).every((other) =>
        box.right <= other.left || other.right <= box.left || box.bottom <= other.top || other.bottom <= box.top));
    }), `Separate 44px map controls at ${width}`);
    for (const control of await controls.all()) {
      await control.scrollIntoViewIfNeeded();
      const scroll = await page.evaluate(() => scrollY);
      await control.click();
      assert.equal(await control.getAttribute("aria-pressed"), "true");
      const expected = (await control.getAttribute("aria-controls")).split(" ").sort();
      assert.deepEqual(await cards.filter({ has: page.locator('.hotel-card-select[aria-pressed="true"]') }).evaluateAll((els) => els.map((el) => el.id).sort()), expected);
      assert(Math.abs(await page.evaluate(() => scrollY) - scroll) < 1, "Map selection stays in place");
    }
    for (const card of await cards.all()) {
      const select = card.locator(".hotel-card-select");
      await select.scrollIntoViewIfNeeded();
      const scroll = await page.evaluate(() => scrollY);
      await select.click({ position: { x: 8, y: 8 } });
      const markerId = await select.getAttribute("aria-controls");
      assert.equal(await page.locator(`#${markerId}`).getAttribute("aria-pressed"), "true");
      assert.equal(await card.getAttribute("data-active"), "true");
      assert(Math.abs(await page.evaluate(() => scrollY) - scroll) < 1, "Card selection stays in place");
      const hotelId = (await card.getAttribute("id")).replace("hotel-", "");
      const route = walking.routes[hotelId];
      assert((await card.locator(".hotel-walk").innerText()).includes(`~${route.minutes} min walk`));
      assert(route.minutes <= 30 && route.minutes === Math.ceil(route.meters / 1609.344 / 3 * 60 / 5) * 5);
      const directions = new URL(await card.getByRole("link", { name: /Walking directions/ }).getAttribute("href"));
      assert.equal(directions.searchParams.get("travelmode"), "walking");
      assert.equal(directions.searchParams.get("destination"), `${walking.destination.lat},${walking.destination.lng}`);
      assert.equal(await card.locator("h2 a").getAttribute("href"), await card.getByRole("link", { name: /Rooms & dates/ }).getAttribute("href"));
    }
    await page.locator("#hotel-marker-courtyard").focus();
    const scroll = await page.evaluate(() => scrollY);
    await page.keyboard.press("End");
    assert.equal(await page.locator("#hotel-marker-hyatt-place").getAttribute("aria-pressed"), "true");
    await page.keyboard.press("Home");
    assert.equal(await page.locator("#hotel-marker-courtyard").getAttribute("aria-pressed"), "true");
    assert(Math.abs(await page.evaluate(() => scrollY) - scroll) < 1, "Keyboard movement stays in place");
    await page.evaluate(() => { document.activeElement?.blur(); scrollTo({ top: 0, behavior: "instant" }); });
    if ([1440, 390, 320].includes(width)) await page.screenshot({ path: `/tmp/west-hotels-${width}.png`, fullPage: true });
    console.log(`Hotel map and seven listings pass at ${width}px`);
  }
  await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  const a11y = await page.evaluate(async () => (await window.axe.run(document.querySelector("main"))).violations.map(({ id, nodes }) => ({ id, count: nodes.length })));
  assert.deepEqual(a11y, [], "Main content accessibility");
  const collection = await page.locator('main script[type="application/ld+json"]').evaluate((element) => JSON.parse(element.textContent));
  assert.equal(collection.mainEntity.numberOfItems, 7);
  for (const entry of collection.mainEntity.itemListElement) {
    const id = new URL(entry.url).hash;
    assert.equal(await page.locator(`${id} h2 a`).getAttribute("href"), entry.item.url);
    assert((await page.locator(id).innerText()).includes(entry.item.name));
  }
  const factSheet = await (await fetch(`${base}/llms-full.txt`)).text();
  assert(collection.mainEntity.itemListElement.every((entry) => factSheet.includes(entry.item.name)));
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 900 } });
  const staticPage = await context.newPage();
  await staticPage.goto(`${base}/where-to-stay`);
  assert.equal(await staticPage.locator('main section[id^="hotel-"]:visible').count(), 7);
  assert.equal(await staticPage.locator('.hotel-map-control:visible, .hotel-card-select:visible').count(), 0);
  assert.equal(await staticPage.locator('figure a[href^="#hotel-"]:visible').count(), 6);
  await staticPage.locator('figure a[href="#hotel-hyatt-place"]').click();
  assert(staticPage.url().endsWith("#hotel-hyatt-place"));
  assert.deepEqual(errors, [], "No browser errors");
  console.log("Keyboard, accessibility, route estimates and no-JavaScript fallback pass");
} finally {
  await browser.close();
}
