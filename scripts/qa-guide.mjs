// Reader journeys and resilience for the illustrated guide.
// node scripts/qa-guide.mjs http://localhost:3000
import { chromium, firefox, webkit } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://localhost:3000";
const engineName = process.env.QA_BROWSER || "chromium";
const browser = await ({ chromium, firefox, webkit }[engineName]).launch();
const routes = ["/", "/watch-practice", "/neighborhood", "/sloan-park", "/autographs", "/where-to-stay", "/food-and-drink", "/beyond-baseball", "/experiences", "/plan-your-visit", "/spring-training", "/spring-training/spring-breakout", "/spring-training/2027", "/spring-training/2027/updates", "/do-you-need-a-car", "/spring-training-with-a-dog", "/history", "/about", "/sources", "/legal"];
async function assertExternalWarnings(page, context) {
  const badLinks = await page.locator("main a[href]").evaluateAll(anchors => anchors.filter(a => {
    if (!/^https?:/.test(a.href) || new URL(a.href).origin === location.origin) return false;
    const cue = a.querySelector(".external-link-cue");
    const accessibleText = a.getAttribute("aria-label") || a.textContent;
    const visibleLink = a.getClientRects().length && getComputedStyle(a).visibility !== "hidden";
    const visibleCue = cue && getComputedStyle(cue).display !== "none" && cue.getBoundingClientRect().width > 0;
    return a.target !== "_blank" || !a.relList.contains("noopener") || !a.relList.contains("noreferrer") ||
      !a.title.includes("external site, opens in a new tab") || !accessibleText.includes("external site, opens in a new tab") ||
      !cue || (visibleLink && !visibleCue);
  }).map(a => a.href));
  assert.deepEqual(badLinks, [], `${context}: external links need visible warnings, accessible new-tab text and secure attributes`);
}
async function assertPracticeAnswers(page) {
  const answer = page.locator(".map-guide-support article").filter({ has: page.getByRole("heading", { name: "Players & autographs", exact: true }) }).locator("p");
  assert(await answer.isVisible(), "Practice answer is visible without opening a disclosure");
  assert.match(await answer.innerText(), /isn’t guaranteed/);
}
async function assertSeasonNotice(page) {
  const home = new URL(page.url()).pathname === "/";
  const notice = page.getByRole("complementary", { name: "Spring training status", exact: true });
  assert.equal(await notice.count(), 1, "Exactly one spring-training notice on each route");
  assert(await notice.isVisible());
  assert.equal(await page.locator(home ? ".atlas-place > .season-banner:first-child" : "body > .season-banner").count(), 1, home ? "Home notice belongs above the map" : "Guide notice belongs above the header");
  assert.equal(await notice.locator("time, .season-banner-date").count(), 0, "No date clutter in the notice");
  assert.doesNotMatch(await notice.locator(".season-banner-link").innerText(), /\d/, "Update link does not repeat a date");
  assert.equal(await notice.getByRole("link").getAttribute("href"), "/spring-training/2027/updates");
}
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
      assert.equal(await page.locator("main details").count(), 0, `Main content must be visible on ${route}`);
      await assertSeasonNotice(page);
      assert(await page.locator(".atlas-choice").evaluateAll(choices => choices.every(choice => {
        const title = choice.querySelector(".atlas-choice-title");
        const art = choice.querySelector(".atlas-choice-art");
        if (!title || !art) return false;
        const text = document.createRange();
        text.selectNodeContents(title);
        return text.getBoundingClientRect().right <= art.getBoundingClientRect().left + 0.5;
      })), `Activity labels must not overlap their illustrations: ${route} at ${width}px`);
      for (const map of await page.locator(".orientation-map:visible").all()) {
        assert.equal(await map.locator(".map-place-fact:visible").count(), await map.locator(".map-place-fact").count(), `All map answers visible on arrival: ${route} at ${width}px`);
        assert.equal(await map.locator('.map-place-fact[inert], .map-place-fact[aria-hidden="true"], .map-place-buttons').count(), 0, `Map answers need no secondary selection: ${route}`);
      }
      await assertExternalWarnings(page, `${route} at ${width}px`);
      const brokenImages = await page.locator("main img").evaluateAll(imgs => imgs.filter(img => img.complete && img.naturalWidth === 0).map(img => img.src));
      assert.deepEqual(brokenImages, [], `Broken image on ${route}`);
    }
    console.log(`✓ Guide layout, headings, images and CTA cleanup at ${width}px`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base, { waitUntil: "networkidle" });
  await assertSeasonNotice(page);
  await page.locator('.atlas-place .map-place-fact[data-active="true"] .text-link').click();
  await page.waitForURL(base + "/sloan-park");
  await assertSeasonNotice(page);
  await page.goBack();
  await page.waitForURL(url => url.pathname === "/");
  await assertSeasonNotice(page);
  await page.getByRole("group", { name: "Choose an activity", exact: true }).getByRole("button", { name: "Watch practice", exact: true }).click();
  assert.equal(new URL(page.url()).pathname, "/", "Choosing an activity stays in the illustrated explorer");
  assert.equal(await page.locator(".atlas-place").getAttribute("data-activity"), "practice");
  assert.equal(await page.locator(".atlas-place .map-place-fact:visible").count(), 3, "All three practice locations are readable without selecting a pin");
  await assertPracticeAnswers(page);
  await page.locator(".site-menu summary").click();
  await page.locator(".site-menu-panel").getByRole("link", { name: "Watch practice", exact: true }).click();
  await page.waitForURL(base + "/watch-practice");
  await assertSeasonNotice(page);
  assert.match(await page.locator("h1:visible").innerText(), /watch Cubs practice/i);
  for (const street of ["Clark St.", "Rio Salado Parkway", "Cubs Way", "Dobson Rd."]) {
    assert(await page.locator(".map-road:visible").filter({ hasText: street }).isVisible(), `Street label ${street}`);
  }
  await assertPracticeAnswers(page);
  const practiceMarker = page.getByRole("group", { name: "Places on the map", exact: true }).getByRole("button", { name: "2 Main practice fields", exact: true });
  const practiceURL = page.url();
  await practiceMarker.click();
  assert.equal(page.url(), practiceURL, "A map marker shows information without navigation");
  assert.equal(await practiceMarker.getAttribute("aria-pressed"), "true");
  assert.match(await page.locator('.map-place-fact[data-active="true"]:visible').innerText(), /Across Clark Street/);
  assert.equal(await page.locator(".map-place-fact:visible").count(), 3, "Pin highlights keep every practice answer visible");
  await page.locator(".site-menu summary").click();
  const contentRoutes = routes.filter(route => route !== "/experiences").sort();
  async function assertAllMenuPages(view) {
    const links = await view.locator(".site-menu-panel a").evaluateAll(links => links.map(link => link.getAttribute("href")).sort());
    assert.deepEqual(links, contentRoutes, "Every public content page appears exactly once in the shared menu");
    assert.deepEqual(await view.locator(".menu-groups h2").allTextContents(), ["At the ballpark", "Around the park", "Your visit"]);
  }
  await assertAllMenuPages(page);
  assert.equal(await page.locator(".site-menu-panel [aria-current=page]").innerText(), "Watch practice");
  await page.setViewportSize({ width: 320, height: 460 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForFunction(() => {
    const menu = document.querySelector(".site-menu-panel");
    const bounds = menu.getBoundingClientRect();
    return bounds.bottom <= innerHeight && bounds.left >= 0 &&
      bounds.right <= innerWidth && menu.scrollHeight > menu.clientHeight;
  });
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".site-menu").getAttribute("open"), null);
  await page.locator(".site-menu summary").click();
  await page.locator(".site-menu-panel").getByRole("link", { name: "2027 dates", exact: true }).click();
  await page.waitForURL(base + "/spring-training/2027");
  await page.waitForFunction(() => !document.querySelector(".site-menu")?.open);
  await page.goto(base + "/my-trip?trip=1&arrival=2027-02-20");
  assert.equal(new URL(page.url()).pathname, "/");
  await page.goto(base + "/experiences");
  assert.equal(new URL(page.url()).pathname, "/", "Retired experiences index redirects to the explorer");
  console.log("✓ Guide discovery, street labels, in-place map facts, visible answers, mobile navigation and retired URL");
  const touchContext = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  try {
    const touch = await touchContext.newPage();
    await touch.goto(base, { waitUntil: "networkidle" });
    const toggle = touch.locator(".site-menu summary");
    await toggle.tap();
    await toggle.focus();
    // Simulate a touch browser that clears focus without focusing the tapped link.
    await touch.evaluate(() => {
      document.addEventListener("mousedown", (event) => {
        if (!event.target.closest(".site-menu-panel a")) return;
        event.preventDefault();
        document.activeElement.blur();
      }, { capture: true });
    });
    await touch.locator(".site-menu-panel").getByRole("link", { name: "Autographs", exact: true }).tap();
    await touch.waitForURL(base + "/autographs");
    assert.equal(await touch.locator("h1").innerText(), "Cubs autographs");
    assert.equal(await touch.locator(".site-menu").getAttribute("open"), null);
  } finally {
    await touchContext.close();
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base + "/autographs");
  const menuToggle = page.locator(".site-menu summary");
  await menuToggle.focus();
  await page.keyboard.press("Enter");
  assert(await page.locator(".site-menu-panel").isVisible(), "Desktop visitors can find all pages directly from Autographs");
  await assertAllMenuPages(page);
  assert.equal(await page.locator(".site-menu-panel [aria-current=page]").innerText(), "Autographs");
  await page.keyboard.press("Escape");
  assert(await menuToggle.evaluate(toggle => toggle === document.activeElement), "Escape returns focus to Menu");
  await menuToggle.click();
  await page.locator(".site-menu-panel").getByRole("link", { name: "Autographs", exact: true }).click();
  assert.equal(await page.locator(".site-menu").getAttribute("open"), null, "Current-page links dismiss the menu too");
  await menuToggle.click();
  await page.locator("h1").click({ position: { x: 5, y: 5 } });
  assert.equal(await page.locator(".site-menu").getAttribute("open"), null, "Clicking outside dismisses the menu");
  await menuToggle.click();
  await page.locator(".site-menu-panel").getByRole("link", { name: "Sloan Park", exact: true }).click();
  await page.waitForURL(base + "/sloan-park");
  assert.equal(await page.locator(".site-menu").getAttribute("open"), null, "Choosing a page dismisses the desktop menu");
  assert.deepEqual(await page.locator(".desktop-nav a").allTextContents(), ["Home", "Sloan Park", "2027 dates"]);
  const gameTabIds = ["seating", "layout"];
  const gameTabList = page.getByRole("tablist", { name: "Explore Sloan Park", exact: true });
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
  assert.equal(await gameTabs.count(), 2);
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
  await page.getByRole("button", { name: "3 Outfield lawn, Full sun", exact: true }).click();
  assert.match(await page.locator("#seating .map-place-fact[data-active=true]").innerText(), /full sun/i);
  await page.locator("#tab-seating").focus();
  for (const [key, id] of [
    ["ArrowRight", "layout"],
    ["ArrowLeft", "seating"],
    ["ArrowLeft", "layout"],
    ["ArrowRight", "seating"],
    ["End", "layout"],
    ["Home", "seating"],
  ]) {
    const before = await page.evaluate(() => scrollY);
    await page.keyboard.press(key);
    await assertGameTab(id, true);
    await settleLayout();
    assert(Math.abs(await page.evaluate(() => scrollY) - before) <= 1, `${key} must not scroll the page`);
  }
  for (const id of ["seating", "layout"]) {
    await page.goto(base + `/sloan-park#${id}`);
    await assertGameTab(id);
  }
  await page.goto(base + "/sloan-park#seating");
  await page.evaluate(() => { location.hash = "#layout"; });
  await assertGameTab("layout");
  await page.evaluate(() => { location.hash = "#seating"; });
  await assertGameTab("seating");
  await page.goBack();
  await assertGameTab("layout");
  await page.goBack();
  await assertGameTab("seating");
  await page.goto(base + "/sloan-park#beyond-game");
  assert.equal(await page.locator("#seating:visible").count(), 1, "Old section links still open Sloan Park");
  assert.equal(await page.locator("#tab-beyond-game").count(), 0, "Retired tab is absent");
  await page.goto(base + "/sloan-park#rules");
  assert(await page.locator("#rules").getByRole("heading", { name: "What can I bring into Sloan Park?" }).isVisible());
  assert.equal(await page.locator(".park-faq article:visible").count(), 7, "FAQ stays visible below the map");
  console.log("✓ Sloan Park choices: single panels, no scroll jumps, keyboard focus, deep links, history and visible FAQ");
  await page.goto(base + "/spring-training/2027");
  await page.getByRole("button", { name: /At Sloan Park/ }).click();
  const schedule = JSON.parse(await readFile(new URL("../src/data/schedule-2027.json", import.meta.url), "utf8"));
  assert.equal(await page.locator("tr[data-home]:visible").count(), schedule.games.filter(g => g.home).length);
  assert.equal(await page.locator('tr[data-home="false"]:visible').count(), 0);
  const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const plain = await noJS.newPage();
  for (const route of routes) {
    await plain.goto(base + route);
    assert.equal(await plain.locator("h1:visible").count(), 1);
    assert(await plain.locator("main").innerText());
    assert.equal(await plain.locator("main details").count(), 0, `No hidden disclosures without JavaScript: ${route}`);
    await assertSeasonNotice(plain);
    await assertExternalWarnings(plain, `${route} without JavaScript`);
    for (const map of await plain.locator(".orientation-map").all()) {
      assert.equal(await map.locator(".map-place-fact:visible").count(), await map.locator(".map-place-fact").count(), `All map facts readable without JavaScript: ${route}`);
      assert.equal(await map.locator(".map-hotspot:visible, .map-place-buttons:visible").count(), 0, `Hide inactive map controls without JavaScript: ${route}`);
      assert.equal(await map.locator('.map-place-fact[inert], .map-place-fact[aria-hidden="true"]').count(), 0, `Map answers accessible without JavaScript: ${route}`);
    }
  }
  await plain.goto(base + "/sloan-park");
  assert(await plain.locator(".game-tab-list").isHidden(), "Hide game-day tab controls without JavaScript");
  assert.equal(await plain.locator(".game-tab-panel:visible").count(), 2, "Both Sloan Park sections readable without JavaScript");
  for (const id of gameTabIds) {
    assert(await plain.locator(`#${id} .game-panel-heading`).isVisible(), `Visible section heading without JavaScript: ${id}`);
    assert((await plain.locator(`#${id}`).innerText()).trim().length > 40, `Readable section content without JavaScript: ${id}`);
  }
  await plain.goto(base + "/watch-practice");
  await assertPracticeAnswers(plain);
  await plain.locator(".site-menu summary").click();
  assert(await plain.locator(".site-menu-panel").isVisible());
  await assertAllMenuPages(plain);
  await plain.locator(".site-menu-panel").getByRole("link", { name: "Autographs", exact: true }).click();
  await plain.waitForURL(base + "/autographs");
  await plain.setViewportSize({ width: 1440, height: 900 });
  await plain.locator(".site-menu summary").click();
  assert(await plain.locator(".site-menu-panel").isVisible(), "Desktop menu works without JavaScript");
  await assertAllMenuPages(plain);
  await noJS.close();
  assert.deepEqual(errors, [], "No browser runtime errors");
  console.log(`✓ Seats, schedule and reading without JavaScript (${engineName})`);
} finally { await browser.close(); }
