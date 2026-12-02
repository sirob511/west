// Reader journeys and resilience for the illustrated guide.
// node scripts/qa-guide.mjs http://localhost:3000
import { chromium, firefox, webkit } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://localhost:3000";
const engineName = process.env.QA_BROWSER || "chromium";
const browser = await ({ chromium, firefox, webkit }[engineName]).launch();
const routes = ["/", "/watch-practice", "/neighborhood", "/sloan-park", "/autographs", "/where-to-stay", "/food-and-drink", "/experiences", "/plan-your-visit", "/spring-training", "/spring-training/2027", "/spring-training/2027/updates", "/do-you-need-a-car", "/spring-training-with-a-dog"];
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of (process.argv.includes("--interactions-only") ? [] : [1440, 768, 390, 320])) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      const bounds = await page.evaluate(() => ({ page: document.documentElement.scrollWidth, viewport: innerWidth }));
      assert(bounds.page <= bounds.viewport + 1, `${route} overflows at ${width}px`);
      assert.equal(await page.locator("h1:visible").count(), 1, route);
      assert.equal(await page.locator('a[href^="/my-trip"], .save-experience').count(), 0, `Trip builder CTA on ${route}`);
      const brokenImages = await page.locator("main img").evaluateAll(imgs => imgs.filter(img => img.complete && img.naturalWidth === 0).map(img => img.src));
      assert.deepEqual(brokenImages, [], `Broken image on ${route}`);
    }
    console.log(`✓ Guide layout, headings, images and CTA cleanup at ${width}px`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.getByRole("link", { name: "Watch practice", exact: true }).last().click();
  await page.waitForURL(base + "/watch-practice");
  assert.match(await page.locator("h1:visible").innerText(), /Yes, you can watch Cubs practice/);
  for (const street of ["Clark St.", "Rio Salado Parkway", "Cubs Way", "Riverview", "Dobson Rd."]) {
    assert(await page.locator(".map-road:visible").filter({ hasText: street }).isVisible(), `Street label ${street}`);
  }
  await page.locator(".guide-details:visible summary").first().click();
  assert(await page.locator(".guide-details:visible details").first().evaluate(el => el.open));
  await page.locator(".mobile-nav summary").click();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".mobile-nav").getAttribute("open"), null);
  await page.locator(".mobile-nav summary").click();
  await page.locator(".mobile-menu").getByRole("link", { name: "Around Sloan Park" }).click();
  await page.waitForURL(base + "/neighborhood");
  await page.waitForFunction(() => !document.querySelector(".mobile-nav")?.open);
  await page.goto(base + "/my-trip?trip=1&arrival=2027-02-20");
  assert.equal(new URL(page.url()).pathname, "/");
  console.log("✓ Guide discovery, street labels, disclosures, mobile navigation and retired URL");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base + "/sloan-park");
  const gameTabIds = ["seating", "rules", "layout", "beyond-game", "faq"];
  const gameTabList = page.getByRole("tablist", { name: "Game day", exact: true });
  const gameTabs = gameTabList.getByRole("tab");
  async function assertGameTab(id, focused = false) {
    await page.waitForFunction(activeId => {
      const tab = document.getElementById(`tab-${activeId}`);
      const panel = document.getElementById(activeId);
      return tab?.getAttribute("aria-selected") === "true" && panel && !panel.hidden;
    }, id);
    assert.equal(await page.locator(".game-tab-panel:visible").count(), 1, `One visible game-day panel: ${id}`);
    assert.equal(await page.locator(".game-tab-panel:visible").getAttribute("id"), id);
    assert.equal(await gameTabList.locator('[role="tab"][aria-selected="true"]').count(), 1);
    assert.equal(await gameTabList.locator('[role="tab"][tabindex="0"]').count(), 1, "One tab in the tab order");
    const selected = page.locator(`#tab-${id}`);
    assert.equal(await selected.getAttribute("tabindex"), "0");
    assert.equal(await selected.getAttribute("aria-controls"), id);
    assert.equal(await page.locator(`#${id}`).getAttribute("aria-labelledby"), `tab-${id}`);
    assert.equal(new URL(page.url()).hash, `#${id}`);
    if (focused) assert.equal(await page.evaluate(() => document.activeElement?.id), `tab-${id}`);
  }
  async function settleLayout() {
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  }
  assert.equal(await gameTabs.count(), 5);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const id of gameTabIds) {
      await page.evaluate(() => window.scrollTo({ top: 80, behavior: "instant" }));
      await settleLayout();
      const before = await page.evaluate(() => scrollY);
      await page.locator(`#tab-${id}`).click();
      await assertGameTab(id);
      await settleLayout();
      assert(Math.abs(await page.evaluate(() => scrollY) - before) <= 1, `Switching to ${id} must not scroll the page at ${width}px`);
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator("#tab-seating").click();
  await page.getByRole("button", { name: "Lawn", exact: true }).click();
  assert.match(await page.locator(".shade-note").innerText(), /full sun/);
  await page.locator("#tab-seating").focus();
  for (const [key, id] of [
    ["ArrowRight", "rules"],
    ["ArrowLeft", "seating"],
    ["ArrowLeft", "faq"],
    ["ArrowRight", "seating"],
    ["End", "faq"],
    ["Home", "seating"],
  ]) {
    const before = await page.evaluate(() => scrollY);
    await page.keyboard.press(key);
    await assertGameTab(id, true);
    await settleLayout();
    assert(Math.abs(await page.evaluate(() => scrollY) - before) <= 1, `${key} must not scroll the page`);
  }
  for (const id of ["rules", "layout"]) {
    await page.goto(base + `/sloan-park#${id}`);
    await assertGameTab(id);
  }
  await page.goto(base + "/sloan-park#rules");
  await page.evaluate(() => { location.hash = "#layout"; });
  await assertGameTab("layout");
  await page.evaluate(() => { location.hash = "#faq"; });
  await assertGameTab("faq");
  await page.goBack();
  await assertGameTab("layout");
  await page.goBack();
  await assertGameTab("rules");
  console.log("✓ Game-day tabs: single panels, no scroll jumps, keyboard focus, deep links and history");
  await page.goto(base + "/spring-training/2027");
  await page.getByRole("button", { name: /At Sloan Park/ }).click();
  const schedule = JSON.parse(await readFile(new URL("../src/data/schedule-2027.json", import.meta.url), "utf8"));
  assert.equal(await page.locator("tr[data-home]:visible").count(), schedule.games.filter(g => g.home).length);
  assert.equal(await page.locator('tr[data-home="false"]:visible').count(), 0);
  const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const plain = await noJS.newPage();
  for (const route of ["/", "/watch-practice", "/neighborhood", "/autographs", "/spring-training/2027/updates", "/do-you-need-a-car", "/spring-training-with-a-dog"]) {
    await plain.goto(base + route);
    assert.equal(await plain.locator("h1:visible").count(), 1);
    assert(await plain.locator("main").innerText());
  }
  await plain.goto(base + "/sloan-park");
  assert(await plain.locator(".game-tab-list").isHidden(), "Hide game-day tab controls without JavaScript");
  assert.equal(await plain.locator(".game-tab-panel:visible").count(), 5, "All five game-day sections readable without JavaScript");
  for (const id of gameTabIds) {
    assert(await plain.locator(`#${id} .game-panel-heading`).isVisible(), `Visible section heading without JavaScript: ${id}`);
    assert((await plain.locator(`#${id}`).innerText()).trim().length > 40, `Readable section content without JavaScript: ${id}`);
  }
  await plain.goto(base + "/watch-practice");
  await plain.locator(".guide-details summary").first().click();
  assert(await plain.locator("details").filter({ has: plain.locator("summary", { hasText: "Will I see a particular player?" }) }).evaluate(el => el.open));
  await plain.locator(".mobile-nav summary").click();
  assert(await plain.locator(".mobile-menu").isVisible());
  await noJS.close();
  assert.deepEqual(errors, [], "No browser runtime errors");
  console.log(`✓ Seats, schedule and reading without JavaScript (${engineName})`);
} finally { await browser.close(); }
