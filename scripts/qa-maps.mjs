// In-place map information, keyboard access and the server-rendered fallback.
// node scripts/qa-maps.mjs http://localhost:3000
import { chromium, firefox } from "playwright";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://127.0.0.1:3000";
const engine = process.env.QA_BROWSER || "chromium";
const browser = await ({ chromium, firefox }[engine]).launch();
const routes = [["/", 1], ["/neighborhood", 5], ["/watch-practice", 3], ["/autographs", 2]];
const activities = [
  { id: "game", title: "Catch a Cubs game", count: 1, first: "Sloan Park", guide: "/sloan-park" },
  { id: "practice", title: "Watch practice", count: 2, first: "Fields 3–6", guide: "/watch-practice" },
  { id: "autographs", title: "Try for an autograph", count: 2, first: "Field 1 · Red Lot", guide: "/autographs" },
  { id: "gear", title: "Bring home Cubs gear", count: 1, first: "Ballpark store", guide: "/gear" },
  { id: "stay", title: "Stay a short walk away", count: 1, first: "Nearby hotels", guide: "/where-to-stay" },
  { id: "food", title: "Eat around the ballpark", count: 1, first: "Hotel restaurants", guide: "/food-and-drink" },
];
async function settle(page) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base, { waitUntil: "networkidle" });
    const choices = page.getByRole("group", { name: "Choose an activity", exact: true });
    const atlas = page.locator(".atlas-place");
    await choices.getByRole("button").first().waitFor();
    assert.equal(await choices.getByRole("button").count(), 6);
    assert.equal(await page.locator("main .orientation-map").count(), 1, "The home explorer shares one map");
    assert.equal(await page.locator(".home-area").count(), 0, "No separate home map section");
    assert(await choices.getByRole("button").evaluateAll(buttons => buttons.every(button => {
      const rect = button.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= innerHeight;
    })), `All six activity choices visible on the first screen at ${width}px`);
    const homeURL = page.url();
    for (const activity of activities) {
      const button = choices.getByRole("button", { name: activity.title, exact: true });
      const beforeScroll = await page.evaluate(() => scrollY);
      await button.click();
      await page.waitForFunction(id => document.querySelector(".atlas-place")?.dataset.activity === id, activity.id);
      await settle(page);
      assert.equal(await button.getAttribute("aria-pressed"), "true");
      assert.equal(await choices.locator('[aria-pressed="true"]').count(), 1, "One selected activity");
      assert.equal(await button.getAttribute("aria-controls"), await atlas.getAttribute("id"));
      assert(await button.evaluate(el => document.activeElement === el), "Activity selection retains focus");
      assert.equal(await atlas.locator(".map-hotspot").count(), activity.count, `${activity.id}: matching locations`);
      assert.equal(await atlas.locator(".map-place-fact:visible").count(), 1, `${activity.id}: immediate place information`);
      assert(await atlas.getByRole("heading", { name: activity.first, exact: true }).isVisible());
      assert.equal(await atlas.locator(".map-place-fact:visible a").getAttribute("href"), activity.guide);
      assert.equal(page.url(), homeURL, `${activity.id}: selecting an activity must not navigate`);
      assert(Math.abs(await page.evaluate(() => scrollY) - beforeScroll) < 1, `${activity.id}: selecting an activity must not scroll at ${width}px`);
    }
    // A shorter next activity must not retain the previous map's second location.
    await choices.getByRole("button", { name: "Watch practice", exact: true }).click();
    await atlas.locator(".map-hotspot").last().click();
    await choices.getByRole("button", { name: "Bring home Cubs gear", exact: true }).click();
    assert.equal(await atlas.locator(".map-place-fact:visible").count(), 1);
    assert(await atlas.getByRole("heading", { name: "Ballpark store", exact: true }).isVisible());
    for (const [title, key, id] of [["Watch practice", "Space", "practice"], ["Try for an autograph", "Enter", "autographs"]]) {
      const button = choices.getByRole("button", { name: title, exact: true });
      await button.focus();
      const beforeScroll = await page.evaluate(() => scrollY);
      await page.keyboard.press(key);
      await settle(page);
      assert.equal(await atlas.getAttribute("data-activity"), id);
      assert.equal(page.url(), homeURL);
      assert(Math.abs(await page.evaluate(() => scrollY) - beforeScroll) < 1, `${key}: activity selection must not scroll`);
      assert(await button.evaluate(el => document.activeElement === el));
    }
    await atlas.locator(".map-place-fact:visible").getByRole("link", { name: "Autograph guide", exact: true }).click();
    await page.waitForURL(base + "/autographs");
    console.log(`✓ Six activities update one shared map, preserve focus/position, and link explicitly to guides at ${width}px`);
    for (const [route, count] of routes) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      if (count > 1) await page.locator('.map-place-fact[data-active="false"][inert]').first().waitFor({ state: "attached" });
      else await page.getByRole("group", { name: "Choose an activity", exact: true }).getByRole("button").first().waitFor();
      const map = page.locator(".orientation-map");
      await map.evaluate(el => el.scrollIntoView({ behavior: "instant", block: "center" }));
      const markers = map.locator(".map-hotspot");
      assert.equal(await markers.count(), count);
      assert(await markers.evaluateAll(buttons => buttons.every(button => {
        const map = button.closest(".orientation-picture").getBoundingClientRect();
        const dot = button.querySelector(".map-marker").getBoundingClientRect();
        return Math.abs(dot.x + dot.width / 2 - (map.x + map.width * parseFloat(button.style.left) / 100)) < 1 &&
          Math.abs(dot.y + dot.height / 2 - (map.y + map.height * parseFloat(button.style.top) / 100)) < 1;
      })), `${route}: marker labels offset the geographic dot`);
      const beforeURL = page.url();
      const beforeScroll = await page.evaluate(() => scrollY);
      const beforeHeight = await map.locator(".map-place-facts").evaluate(el => el.getBoundingClientRect().height);
      for (let i = 0; i < count; i++) {
        await markers.nth(i).click();
        assert.equal(await markers.nth(i).getAttribute("aria-pressed"), "true", `${route}: marker ${i + 1}`);
        assert.equal(await map.locator(".map-place-fact:visible").count(), 1, `${route}: one fact visible`);
        assert.equal(page.url(), beforeURL, `${route}: marker changed URL`);
        assert(Math.abs(await page.evaluate(() => scrollY) - beforeScroll) < 1, `${route}: marker scrolled page at ${width}`);
        assert(Math.abs(await map.locator(".map-place-facts").evaluate(el => el.getBoundingClientRect().height) - beforeHeight) < 1, `${route}: panel height changed`);
        assert(await map.locator('.map-place-fact[data-active="false"]').evaluateAll(els => els.every(el => el.inert && el.getAttribute("aria-hidden") === "true")), `${route}: inactive panels exposed`);
      }
      const inactiveLinks = map.locator('.map-place-fact[data-active="false"] a');
      if (await inactiveLinks.count()) {
        assert.equal(await inactiveLinks.first().evaluate(el => { el.focus(); return document.activeElement === el; }), false, `${route}: inactive link accepted focus`);
      }
      await markers.first().evaluate(el => el.focus({ preventScroll: true }));
      await page.keyboard.press("ArrowRight");
      assert.equal(await markers.nth(count > 1 ? 1 : 0).getAttribute("aria-pressed"), "true");
      assert(await markers.nth(count > 1 ? 1 : 0).evaluate(el => document.activeElement === el));
      await page.keyboard.press("End");
      assert.equal(await markers.last().getAttribute("aria-pressed"), "true");
      await page.keyboard.press("Home");
      assert.equal(await markers.first().getAttribute("aria-pressed"), "true");
      assert.equal(page.url(), beforeURL);
      assert(Math.abs(await page.evaluate(() => scrollY) - beforeScroll) < 1, `${route}: keyboard moved page`);
      if (count === 1) assert.equal(await map.locator(".map-place-buttons").count(), 0, "Single locations do not need a duplicate selector");
      if (width === 390 && count > 1) {
        const placeButtons = map.locator(".map-place-buttons button");
        await placeButtons.last().click();
        assert.equal(await markers.last().getAttribute("aria-pressed"), "true");
        assert.equal(page.url(), beforeURL);
        assert(Math.abs(await page.evaluate(() => scrollY) - beforeScroll) < 1, `${route}: place button scrolled page`);
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      assert.equal(overflow, false, `${route}: horizontal overflow at ${width}`);
      if (route === "/autographs") await page.screenshot({ path: `/tmp/west-map-${width}.png`, fullPage: true });
    }
    console.log(`✓ Map selection, stable layout, keyboard, focus and no navigation at ${width}px`);
  }
  const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const plain = await noJS.newPage();
  for (const [route, count] of routes) {
    await plain.goto(base + route, { waitUntil: "networkidle" });
    assert.equal(await plain.locator(".map-hotspot:visible, .map-place-buttons button:visible").count(), 0, `${route}: no-JS controls visible`);
    assert.equal(await plain.locator(".map-place-fact:visible").count(), count, `${route}: no-JS facts missing`);
    assert.equal(await plain.locator(".map-place-fact[inert], .map-place-fact[aria-hidden=true]").count(), 0, `${route}: no-JS facts inaccessible`);
    if (["/", "/neighborhood"].includes(route)) assert.equal(await plain.locator(".map-place-fact a:visible").count(), count, `${route}: no-JS guide links missing`);
    if (route === "/") {
      const choices = plain.getByRole("group", { name: "Choose an activity", exact: true });
      assert.equal(await choices.getByRole("button").count(), 0, "No nonworking activity controls without JavaScript");
      assert.equal(await choices.getByRole("link").count(), 6, "All six guide links available without JavaScript");
      for (const activity of activities) {
        const link = choices.getByRole("link", { name: activity.title, exact: true });
        assert(await link.isVisible());
        assert.equal(await link.getAttribute("href"), activity.guide);
      }
    }
  }
  await noJS.close();
  assert.deepEqual(errors, []);
  console.log(`✓ All map facts and guide links readable without JavaScript (${engine})`);
} finally { await browser.close(); }
