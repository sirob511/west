// In-place map information, keyboard access and the server-rendered fallback.
// node scripts/qa-maps.mjs http://localhost:3000
import { chromium, firefox } from "playwright";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://127.0.0.1:3000";
const engine = process.env.QA_BROWSER || "chromium";
const browser = await ({ chromium, firefox }[engine]).launch();
const routes = [["/", 5], ["/neighborhood", 5], ["/watch-practice", 3], ["/autographs", 2]];
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [route, count] of routes) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      await page.locator('.map-place-fact[data-active="false"][inert]').first().waitFor({ state: "attached" });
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
      assert.equal(await markers.nth(1).getAttribute("aria-pressed"), "true");
      assert(await markers.nth(1).evaluate(el => document.activeElement === el));
      await page.keyboard.press("End");
      assert.equal(await markers.last().getAttribute("aria-pressed"), "true");
      await page.keyboard.press("Home");
      assert.equal(await markers.first().getAttribute("aria-pressed"), "true");
      assert.equal(page.url(), beforeURL);
      assert(Math.abs(await page.evaluate(() => scrollY) - beforeScroll) < 1, `${route}: keyboard moved page`);
      if (width === 390) {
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
  }
  await noJS.close();
  assert.deepEqual(errors, []);
  console.log(`✓ All map facts and guide links readable without JavaScript (${engine})`);
} finally { await browser.close(); }
