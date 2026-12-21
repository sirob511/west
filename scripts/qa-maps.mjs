// Visible map answers, optional marker highlights and the server-rendered fallback.
// node scripts/qa-maps.mjs http://localhost:3000
import { chromium, firefox } from "playwright";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://127.0.0.1:3000";
const engine = process.env.QA_BROWSER || "chromium";
const browser = await ({ chromium, firefox }[engine]).launch();
const routes = [["/", 1], ["/neighborhood", 5], ["/watch-practice", 3], ["/autographs", 2]];
const activities = [
  { id: "game", title: "Sloan Park", count: 1, first: "Sloan Park", guide: "/sloan-park" },
  { id: "practice", title: "Watch practice", count: 3, first: "Fields 3–6", guide: "/watch-practice", full: true },
  { id: "autographs", title: "Autographs", count: 2, first: "Field 1 · Red Lot", guide: "/autographs", full: true },
  { id: "stay", title: "Hotels", count: 7, guide: "/where-to-stay", full: true },
  { id: "food", title: "Eat & drink", count: 1, first: "Hotel restaurants", guide: "/food-and-drink" },
];
async function settle(page) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}
async function guideDetails(root) {
  return root.locator(".map-place-facts, figcaption, .map-guide-support, .guide-sources, .hotel-walk-comparison, .hotel-map-cards, .hotel-map-guide + .fine-print, .answer-details")
    .evaluateAll(sections => sections.map(section => ({
      text: section.innerText.replace(/\s+/g, " ").trim(),
      links: [...section.querySelectorAll("a")].map(link => link.getAttribute("href")),
    })));
}
async function assertReadableFacts(map, count, context) {
  const facts = map.locator(".map-place-fact");
  assert.equal(await facts.count(), count, `${context}: all place answers rendered`);
  assert.equal(await map.locator(".map-place-fact:visible").count(), count, `${context}: all place answers visible without a pin click`);
  assert.equal(await map.locator('.map-place-fact[inert], .map-place-fact[aria-hidden="true"]').count(), 0, `${context}: all answers accessible`);
  assert(await facts.evaluateAll(elements => {
    const boxes = elements.map(element => element.getBoundingClientRect());
    return elements.every(element => element.querySelector("h2, h3") && element.querySelector("p")?.textContent.trim()) &&
      boxes.every((box, i) => boxes.slice(i + 1).every(other =>
        box.right <= other.left + 1 || other.right <= box.left + 1 || box.bottom <= other.top + 1 || other.bottom <= box.top + 1));
  }), `${context}: readable answers must not overlap`);
  assert.equal(await map.locator(".map-place-buttons").count(), 0, `${context}: no duplicate mobile place selector`);
}
async function assertSelectedFact(map, marker, context) {
  assert.equal(await marker.getAttribute("aria-pressed"), "true", `${context}: selected marker`);
  assert.equal(await map.locator('.map-hotspot[aria-pressed="true"]').count(), 1, `${context}: one selected marker`);
  const highlighted = map.locator('.map-place-fact[data-active="true"]');
  assert.equal(await highlighted.count(), 1, `${context}: one highlighted answer`);
  assert.equal(await highlighted.getAttribute("id"), await marker.getAttribute("aria-controls"), `${context}: highlight matches the marker`);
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
    assert.equal(await choices.getByRole("button").count(), 5);
    assert.equal(await page.locator("main .orientation-map").count(), 1, "The home explorer shares one map");
    assert.equal(await page.locator(".home-area").count(), 0, "No separate home map section");
    assert(await choices.getByRole("button").evaluateAll(buttons => buttons.every(button => {
      const rect = button.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= innerHeight;
    })), `All five activity choices visible on the first screen at ${width}px`);
    const homeURL = page.url();
    const artwork = atlas.locator(".orientation-picture");
    const mapBox = await artwork.boundingBox();
    const guide = await browser.newPage({ viewport: page.viewportSize() });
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
      assert.deepEqual(await artwork.boundingBox(), mapBox, `${activity.id}: same map position and size`);
      if (activity.id === "stay") {
        assert.equal(await atlas.locator(".hotel-map-card:visible").count(), activity.count);
        const pins = atlas.locator(".hotel-map-control:visible, .hotel-map-mobile-pin:visible, .hotel-map-mobile-direction:visible");
        assert.equal(await pins.count(), activity.count);
        for (const [index, pin] of (await pins.all()).entries()) {
          await pin.click();
          const strip = atlas.locator('.hotel-map-note-panel:visible, .hotel-map-mobile-note:visible');
          const box = await strip.boundingBox();
          assert(box.y >= mapBox.y + mapBox.height && box.width >= mapBox.width, "Selected hotel spans the space below the map");
          const card = atlas.locator(".hotel-map-card").nth(index);
          assert.equal(await strip.locator(".hotel-note-links .booking-link a").getAttribute("href"), await card.locator("h2 a").getAttribute("href"));
          assert.equal(await strip.locator(".hotel-note-links > a").getAttribute("href"), await card.locator(".hotel-links > a").getAttribute("href"));
          assert.deepEqual(await artwork.boundingBox(), mapBox, "Selection must not move or resize the map");
        }
      } else {
        assert.equal(await atlas.locator(".map-hotspot").count(), activity.count, `${activity.id}: matching locations`);
        await assertReadableFacts(atlas, activity.count, `${activity.id} at ${width}px`);
        assert(await atlas.getByRole("heading", { name: activity.first, exact: true }).isVisible());
      }
      if (activity.full) {
        assert.equal(await atlas.locator(`a[href="${activity.guide}"]`).count(), 0, "No detour for more details");
        await guide.goto(base + activity.guide, { waitUntil: "networkidle" });
        assert.deepEqual(await guideDetails(atlas), await guideDetails(guide.locator("main")), `${activity.id}: home matches the guide's copy and links`);
      } else {
        assert.equal(await atlas.locator(".map-place-fact :is(h2,h3) a").first().getAttribute("href"), activity.guide);
        assert.equal(await atlas.locator(".map-place-fact > .text-link").first().getAttribute("href"), activity.guide);
      }
      assert.equal(page.url(), homeURL, `${activity.id}: selecting an activity must not navigate`);
      assert(Math.abs(await page.evaluate(() => scrollY) - beforeScroll) < 1, `${activity.id}: selecting an activity must not scroll at ${width}px`);
    }
    await guide.close();
    // A shorter next activity must not retain the previous map's third location.
    await choices.getByRole("button", { name: "Watch practice", exact: true }).click();
    await atlas.locator(".map-hotspot").last().click();
    await choices.getByRole("button", { name: "Hotels", exact: true }).click();
    assert.equal(await atlas.locator(".hotel-map-card:visible").count(), 7);
    assert.equal(await atlas.locator('.hotel-map-figure [aria-pressed="true"]').count(), 0);
    for (const [title, key, id] of [["Watch practice", "Space", "practice"], ["Autographs", "Enter", "autographs"]]) {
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
    assert(await atlas.getByRole("heading", { name: "When to go", exact: true }).isVisible());
    console.log(`✓ Five activities share one map, including full hotel, practice and autograph guides at ${width}px`);
    for (const [route, count] of routes) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      const map = page.locator(".orientation-map");
      await assertReadableFacts(map, count, `${route} initially at ${width}px`);
      await map.locator(".orientation-picture").evaluate(el => el.scrollIntoView({ behavior: "instant", block: "center" }));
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
        await assertSelectedFact(map, markers.nth(i), `${route}: marker ${i + 1}`);
        await assertReadableFacts(map, count, `${route} after marker ${i + 1}`);
        assert(await markers.nth(i).evaluate(el => document.activeElement === el), `${route}: marker retains focus`);
        assert.equal(page.url(), beforeURL, `${route}: marker changed URL`);
        assert(Math.abs(await page.evaluate(() => scrollY) - beforeScroll) < 1, `${route}: marker scrolled page at ${width}`);
        assert(Math.abs(await map.locator(".map-place-facts").evaluate(el => el.getBoundingClientRect().height) - beforeHeight) < 1, `${route}: panel height changed`);
      }
      const inactiveLinks = map.locator('.map-place-fact[data-active="false"] a');
      if (await inactiveLinks.count()) {
        assert(await inactiveLinks.first().evaluate(el => { el.focus({ preventScroll: true }); return document.activeElement === el; }), `${route}: unhighlighted answer link must remain focusable`);
      }
      await markers.first().evaluate(el => el.focus({ preventScroll: true }));
      await page.keyboard.press("ArrowRight");
      assert.equal(await markers.nth(count > 1 ? 1 : 0).getAttribute("aria-pressed"), "true");
      assert(await markers.nth(count > 1 ? 1 : 0).evaluate(el => document.activeElement === el));
      await page.keyboard.press("ArrowLeft");
      await assertSelectedFact(map, markers.first(), `${route}: ArrowLeft`);
      await page.keyboard.press("End");
      await assertSelectedFact(map, markers.last(), `${route}: End`);
      await page.keyboard.press("Home");
      await assertSelectedFact(map, markers.first(), `${route}: Home`);
      await assertReadableFacts(map, count, `${route} after keyboard selection`);
      assert.equal(page.url(), beforeURL);
      assert(Math.abs(await page.evaluate(() => scrollY) - beforeScroll) < 1, `${route}: keyboard moved page`);
      const cards = map.locator(".map-fact-select");
      await cards.last().click();
      await assertSelectedFact(map, markers.last(), `${route}: answer card click`);
      await cards.first().evaluate(el => el.focus({ preventScroll: true }));
      await page.keyboard.press("Space");
      await assertSelectedFact(map, markers.first(), `${route}: answer card keyboard`);
      assert.equal(await cards.first().getAttribute("aria-pressed"), "true");
      assert(await map.locator('.map-place-fact[data-active="true"]').evaluate(el => getComputedStyle(el).backgroundColor !== "rgba(0, 0, 0, 0)"), `${route}: selected answer needs a clear background`);
      assert.equal(page.url(), beforeURL, `${route}: answer selection changed URL`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      assert.equal(overflow, false, `${route}: horizontal overflow at ${width}`);
      if (route === "/autographs") await page.screenshot({ path: `/tmp/west-map-${width}.png`, fullPage: true });
    }
    console.log(`✓ All map answers visible, optional highlights, stable layout and keyboard focus at ${width}px`);
  }
  const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const plain = await noJS.newPage();
  for (const [route, count] of routes) {
    await plain.goto(base + route, { waitUntil: "networkidle" });
    assert.equal(await plain.locator(".map-hotspot:visible, .map-fact-select:visible, .map-place-buttons button:visible").count(), 0, `${route}: no-JS controls visible`);
    assert.equal(await plain.locator(".map-static-marker:visible").count(), count, `${route}: no-JS map references missing`);
    await assertReadableFacts(plain.locator(".orientation-map"), count, `${route} without JavaScript`);
    if (["/", "/neighborhood"].includes(route)) {
      assert.equal(await plain.locator(".map-place-fact > .text-link:visible").count(), count, `${route}: no-JS guide links missing`);
      assert.equal(await plain.locator(".map-place-fact :is(h2,h3) a:visible").count(), count, `${route}: no-JS heading links missing`);
    }
    if (route === "/") {
      const choices = plain.getByRole("group", { name: "Choose an activity", exact: true });
      assert.equal(await choices.getByRole("button").count(), 0, "No nonworking activity controls without JavaScript");
      assert.equal(await choices.getByRole("link").count(), 5, "All five guide links available without JavaScript");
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
