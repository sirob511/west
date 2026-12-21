// Hotel listings, desktop route rendering, keyboard use and static mobile map.
// npm run qa:hotels -- http://localhost:3100 [chromium|webkit|firefox]
import { chromium, webkit, firefox } from "playwright";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = process.argv[2] || "http://localhost:3100";
const engine = process.argv[3] || "chromium";
assert(["chromium", "webkit", "firefox"].includes(engine), "Supported browser engine");
const walking = JSON.parse(await readFile(new URL("../src/data/hotel-walking.json", import.meta.url)));
const browser = await ({ chromium, webkit, firefox })[engine].launch({ executablePath: process.env.HOTEL_QA_BROWSER_EXECUTABLE });
const errors = [];
const locations = ["courtyard", "sheraton", "hilton-garden", "homewood", "fairfield", "towneplace", "hyatt-place"];

async function freshPage(previous, viewport, reducedMotion = "reduce") {
  // Each viewport starts from a new document. Reloading a live Next.js page can
  // abort an unrelated link prefetch and report a WebKit access-control error.
  // Keep collecting every page error during the complete flow under test;
  // intentional fixture disposal is not a visitor interaction.
  if (previous) {
    previous.removeAllListeners("pageerror");
    await previous.close();
  }
  const page = await browser.newPage({ viewport, reducedMotion });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${base}/where-to-stay`, { waitUntil: "networkidle" });
  assert.equal(await page.locator('.hotel-map-control[aria-pressed="true"], .hotel-card-select[aria-pressed="true"]').count(), 0, "Loading the page does not select a hotel");
  assert.equal(await page.locator('.hotel-map-card[data-active="true"], .hotel-map-note-panel[data-active="true"]').count(), 0, "Loading the page does not highlight a card or show hotel details");
  assert.equal(await page.locator(".hotel-map-route:visible, .hotel-route-dashes[d]").count(), 0, "No route is drawn before a hotel is selected");
  assert.equal((await page.locator(".hotel-map-status").textContent()).trim(), "", "No hotel is announced before selection");
  assert.equal(await page.locator('.hotel-map-control[tabindex="0"]').count(), 1, "Empty selection retains a keyboard entry point");
  assert.equal(await page.locator("#hotel-marker-courtyard").getAttribute("tabindex"), "0");
  assert.equal(await page.locator(".hotel-map-note-empty:visible").count(), viewport.width > 1100 ? 1 : 0);
  return page;
}

async function mapBounds(page) {
  return page.locator(".hotel-map-control, .hotel-map-picture, .hotel-map-note").evaluateAll((elements) => elements.map((el) => {
    const { x, y, width, height } = el.getBoundingClientRect();
    return { id: el.id || el.className, x: x + scrollX, y: y + scrollY, width, height };
  }));
}

async function assertMapStable(page, before, label) {
  const after = await mapBounds(page);
  assert.equal(after.length, before.length);
  for (let index = 0; index < before.length; index++) {
    assert.equal(after[index].id, before[index].id);
    for (const dimension of ["x", "y", "width", "height"]) {
      assert(Math.abs(after[index][dimension] - before[index][dimension]) <= 1,
        `${label}: ${before[index].id} ${dimension} stays stable (${before[index][dimension]} → ${after[index][dimension]})`);
    }
  }
}

async function checkListings(page) {
  const cards = page.locator('main section[id^="hotel-"]');
  assert.equal(await cards.count(), 7);
  for (const card of await cards.all()) {
    const hotelId = (await card.getAttribute("id")).replace("hotel-", "");
    const route = walking.routes[hotelId];
    assert((await card.locator(".hotel-walk").innerText()).includes(`~${route.minutes} min walk`));
    assert(route.minutes <= 30 && route.minutes === Math.ceil(route.meters / 1609.344 / 3 * 60 / 5) * 5);
    const directions = new URL(await card.getByRole("link", { name: /Walking directions/ }).getAttribute("href"));
    assert.equal(directions.searchParams.get("travelmode"), "walking");
    assert.equal(directions.searchParams.get("destination"), `${walking.destination.lat},${walking.destination.lng}`);
    assert.equal(await card.locator("h2 a").getAttribute("href"), await card.getByRole("link", { name: /Check availability/ }).getAttribute("href"));
  }
}

async function checkDesktop(page, width, height) {
  const cards = page.locator('main section[id^="hotel-"]');
  const controls = page.locator(".hotel-map-control:visible");
  assert.equal(await controls.count(), 7);
  assert.equal(await page.locator(".hotel-map-desktop-arrow:visible").count(), 2);
  assert.equal(await page.locator(".hotel-map-mobile-pin:visible").count(), 0);
  assert(await controls.evaluateAll((elements) => {
    const boxes = elements.map((el) => el.getBoundingClientRect());
    return boxes.every((box, i) => box.width >= 44 && box.height >= 44 && boxes.slice(i + 1).every((other) =>
      box.right <= other.left || other.right <= box.left || box.bottom <= other.top || other.bottom <= box.top));
  }), `Separate 44px map controls at ${width}`);
  // Exercise real keyboard entry from the empty state before any pointer
  // selection. A visible map must remain reachable with no selected hotel.
  const emptyBounds = await mapBounds(page);
  for (let count = 0; count < 20; count++) {
    await page.keyboard.press("Tab");
    if (await page.locator("#hotel-marker-courtyard").evaluate((el) => el === document.activeElement)) break;
  }
  assert(await page.locator("#hotel-marker-courtyard").evaluate((el) => el === document.activeElement), "Tab reaches the unselected map");
  assert.equal(await page.locator("#hotel-marker-courtyard").getAttribute("aria-pressed"), "true", "Keyboard focus selects the first hotel");
  await assertMapStable(page, emptyBounds, `${engine} ${width}×${height} first selection`);
  for (const control of await controls.all()) {
    await control.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    const box = await control.boundingBox();
    const scroll = await page.evaluate(() => scrollY);
    const before = await mapBounds(page);
    // Use the already-visible target directly. Locator.click may independently
    // round/reposition Firefox's scroll offset while preparing its click.
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    assert.equal(await control.getAttribute("aria-pressed"), "true");
    const controlled = (await control.getAttribute("aria-controls")).split(" ");
    const expected = controlled.filter((id) => !id.startsWith("hotel-note-")).sort();
    assert.deepEqual(await cards.filter({ has: page.locator('.hotel-card-select[aria-pressed="true"]') }).evaluateAll((els) => els.map((el) => el.id).sort()), expected);
    const note = page.locator('.hotel-map-note-panel[data-active="true"]');
    assert.equal(await note.count(), 1);
    assert.equal(await page.locator(".hotel-map-note-empty:visible").count(), 0, "Selecting a hotel replaces the empty note");
    assert(controlled.includes(await note.getAttribute("id")));
    assert(await note.evaluate((el) => { const box = el.getBoundingClientRect(); return box.top >= 0 && box.bottom <= innerHeight; }), `Immediate hotel feedback visible at ${width}×${height}`);
    assert.equal(await page.locator('.hotel-map-note-panel[aria-hidden="true"]:not([inert])').count(), 0);
    assert.equal(await page.locator(".hotel-route-reveal").evaluate((el) => el.getAnimations().length), 0, "Reduced motion has no route animation");
    assert.equal(await page.locator(".hotel-note-feedback").evaluateAll((els) => els.flatMap((el) => el.getAnimations()).length), 0, "Reduced motion has no feedback animation");
    const afterScroll = await page.evaluate(() => scrollY);
    assert(Math.abs(afterScroll - scroll) <= 1, `${engine} ${width}×${height} ${await control.getAttribute("id")}: map selection stays in place (${scroll} → ${afterScroll})`);
    await assertMapStable(page, before, `${engine} ${width}×${height} selection`);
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
  }
  // Put keyboard focus on the visible map before measuring selection. WebKit
  // applies a programmatic focus scroll on its next frame, not synchronously.
  await page.locator("#hotel-marker-courtyard").evaluate(async (el) => {
    el.scrollIntoView({ block: "center", behavior: "instant" });
    el.focus({ preventScroll: true });
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  const scroll = await page.evaluate(() => scrollY);
  await page.keyboard.press("End");
  assert.equal(await page.locator("#hotel-marker-hyatt-place").getAttribute("aria-pressed"), "true");
  const afterEnd = await page.evaluate(() => scrollY);
  assert(Math.abs(afterEnd - scroll) <= 1, `${engine} ${width}×${height}: End selects without scrolling (${scroll} → ${afterEnd})`);
  assert.equal(await page.locator('.hotel-map-control[tabindex="0"]').count(), 1, "One map tab stop");
  await page.keyboard.press("Tab");
  assert(await page.locator("#hotel-note-hyatt-place").evaluate((el) => el.contains(document.activeElement)), "Tab enters the selected hotel's immediate actions");
  await page.keyboard.press("Shift+Tab");
  assert(await page.locator("#hotel-marker-hyatt-place").evaluate((el) => el === document.activeElement));
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const beforeHome = await page.evaluate(() => scrollY);
  await page.keyboard.press("Home");
  assert.equal(await page.locator("#hotel-marker-courtyard").getAttribute("aria-pressed"), "true");
  assert(Math.abs(await page.evaluate(() => scrollY) - beforeHome) < 1, "Home selects without scrolling");
}

async function checkMobile(page) {
  assert.equal(await page.locator(".hotel-map-control:visible, .hotel-card-select:visible, .hotel-map-note:visible, .hotel-map-edges:visible, .hotel-map-route:visible").count(), 0, "Small screens show a static map, without desktop controls or arrows");
  assert.equal(await page.locator(".hotel-map-mobile-pin:visible").count(), 2, "Two nearby hotels have tappable numbered markers");
  const mobileNote = page.getByRole("region", { name: "Selected hotel" });
  assert.equal(await page.locator(".hotel-map-mobile-direction:visible").count(), 5, "Four west markers and one east marker show hotels beyond the map");
  for (const [label, direction, heading] of [
    ["Courtyard Mesa", "", "Courtyard Mesa"],
    ["Sheraton Mesa", "", "Sheraton Mesa"],
    ["Hilton Garden Inn", ", west of Sloan Park", "Hilton Garden Inn"],
    ["Homewood Suites", ", west of Sloan Park", "Homewood Suites"],
    ["Fairfield Inn", ", west of Sloan Park", "Fairfield Inn"],
    ["TownePlace Suites", ", west of Sloan Park", "TownePlace Suites"],
    ["Hyatt Place", ", east of Sloan Park", "Hyatt Place"],
  ]) {
    const marker = page.getByRole("button", { name: `View ${label} hotel details${direction}` });
    await marker.scrollIntoViewIfNeeded();
    const beforeClick = await page.evaluate(() => ({ url: location.href, scroll: scrollY }));
    await marker.click();
    assert.equal(await marker.getAttribute("aria-pressed"), "true");
    assert(await mobileNote.getByRole("heading", { name: new RegExp(heading) }).isVisible());
    assert.deepEqual(await page.evaluate(() => ({ url: location.href, scroll: scrollY })), beforeClick, "Selecting a hotel leaves the URL and scroll position unchanged");
  }
  assert.equal(await page.locator('main section[id^="hotel-"]:visible').count(), 7);
  const before = await page.locator('.hotel-map-control[aria-pressed="true"]').evaluateAll((els) => els.map((el) => el.id));
  await page.locator("#hotel-hyatt-place h2 a").focus();
  assert.deepEqual(await page.locator('.hotel-map-control[aria-pressed="true"]').evaluateAll((els) => els.map((el) => el.id)), before, "Mobile links do not update a hidden desktop selection");
}

async function checkTextReflow(page) {
  // Text-only enlargement is stricter than an ordinary 200% browser zoom,
  // which narrows the CSS viewport and switches this page to its static map.
  await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
  for (const location of locations) {
    const before = await mapBounds(page);
    await page.locator(`#hotel-marker-${location}`).evaluate((el) => el.click());
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Enlarged text does not cause horizontal scrolling");
    await assertMapStable(page, before, `${engine} enlarged text ${location}`);
    const note = page.locator('.hotel-map-note-panel[data-active="true"]');
    assert(await note.evaluate((el) => el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1), "Selected note expands for enlarged text instead of clipping it");
    const noteBox = await note.boundingBox();
    const mapBox = await page.locator(".hotel-map-picture").boundingBox();
    assert(noteBox.x >= mapBox.x + mapBox.width || noteBox.x + noteBox.width <= mapBox.x || noteBox.y >= mapBox.y + mapBox.height || noteBox.y + noteBox.height <= mapBox.y, "Enlarged note never covers the map");
    for (const link of await note.getByRole("link").all()) {
      await link.focus();
      assert(await link.evaluate((el) => el === document.activeElement), "Enlarged hotel actions remain keyboard reachable");
    }
  }
}

// Inspect real browser pixels, not merely animation CSS. The previous bug had
// correct CSS values while SVG unit conversion painted islands along the route.
// Only the other map layers are hidden, preserving the route's actual viewport,
// geometry, mask, strokes and browser renderer. No full-page golden snapshots.
async function rasterRoute(page, location, viewportWidth) {
  // Map labels are visually hidden for pixel isolation; the behavior above
  // already exercises real pointer clicks on every visible desktop control.
  await page.locator(`#hotel-marker-${location}`).evaluate((element) => element.click());
  const geometry = await page.locator(".hotel-route-dashes").evaluate(async (path) => {
    const reveal = document.querySelector(".hotel-route-reveal");
    const animation = reveal.getAnimations()[0];
    if (!animation) throw new Error("Selecting a desktop hotel must start its route animation");
    animation.pause();
    animation.currentTime = 0;
    window.__hotelRouteAnimation = animation;
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const svgBox = path.ownerSVGElement.getBoundingClientRect();
    const transform = path.getScreenCTM();
    const pathLength = path.getTotalLength();
    const samples = [];
    let distance = 0;
    let previous;
    // Dense samples measure screen distance even if a future SVG implementation
    // changes its internal coordinate system.
    for (let n = 0; n <= 4000; n++) {
      const point = path.getPointAtLength(pathLength * n / 4000).matrixTransform(transform);
      if (previous) distance += Math.hypot(point.x - previous.x, point.y - previous.y);
      samples.push({ x: point.x - svgBox.x, y: point.y - svgBox.y, distance });
      previous = point;
    }
    const style = getComputedStyle(path);
    return { samples, length: distance, color: style.stroke.match(/[\d.]+/g).slice(0, 3).map(Number), width: Number.parseFloat(style.strokeWidth) };
  });
  assert(geometry.width >= 4, "Route has a clear, at least 4px stroke");

  async function pixelsAt(fraction) {
    const progress = await page.evaluate(async (fraction) => {
      const animation = window.__hotelRouteAnimation;
      animation.currentTime = Number(animation.effect.getTiming().duration) * fraction;
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return fraction === 1 ? 1 : animation.effect.getComputedTiming().progress;
    }, fraction);
    const png = await page.locator(".hotel-map-route").screenshot({ scale: "css", animations: "allow" });
    const painted = await page.evaluate(async ({ image, samples, color }) => {
      const bitmap = new Image();
      bitmap.src = `data:image/png;base64,${image}`;
      await bitmap.decode();
      const canvas = document.createElement("canvas");
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const context = canvas.getContext("2d");
      context.drawImage(bitmap, 0, 0);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      return samples.map(({ x, y }) => {
        // A one-pixel neighborhood avoids rounding and antialiasing differences.
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const px = Math.round(x) + dx;
          const py = Math.round(y) + dy;
          if (px < 0 || py < 0 || px >= canvas.width || py >= canvas.height) continue;
          const index = (py * canvas.width + px) * 4;
          if (color.every((channel, channelIndex) => Math.abs(channel - pixels[index + channelIndex]) < 35)) return true;
        }
        return false;
      });
    }, { image: png.toString("base64"), samples: geometry.samples, color: geometry.color });
    return { painted, progress };
  }

  const completed = await pixelsAt(1);
  let blankStart = null;
  let maxBlank = 0;
  for (let index = 0; index < completed.painted.length; index++) {
    const distance = geometry.samples[index].distance;
    // SVG clips its stroke at an artwork edge; exclude just that boundary.
    if (distance < 3 || distance > geometry.length - 3) continue;
    if (!completed.painted[index] && blankStart === null) blankStart = distance;
    if (completed.painted[index]) blankStart = null;
    if (blankStart !== null) maxBlank = Math.max(maxBlank, distance - blankStart);
  }
  assert(maxBlank <= 11, `${engine} ${viewportWidth}px ${location}: completed route has no abnormal blank stretches (${maxBlank.toFixed(1)}px maximum)`);
  assert(completed.painted.filter(Boolean).length > completed.painted.length * .45, "Completed route is substantially visible");

  for (const fraction of [0, .2, .5, .8]) {
    const { painted, progress } = await pixelsAt(fraction);
    const front = progress * geometry.length;
    let expectedPrefix = 0;
    let missingPrefix = 0;
    let downstream = 0;
    for (let index = 0; index < painted.length; index++) {
      const distance = geometry.samples[index].distance;
      // At a tight corner the wide reveal stroke can touch the next few
      // pixels of the same bend. Allow that local cap/join, not remote islands.
      if (distance < front - 12 && completed.painted[index]) {
        expectedPrefix++;
        if (!painted[index]) missingPrefix++;
      }
      if (distance > front + 12 && painted[index]) downstream++;
    }
    if (downstream) {
      await page.locator(".hotel-map-route").screenshot({ path: `/tmp/hotel-route-failure-${engine}.png`, animations: "allow" });
    }
    assert.equal(downstream, 0, `${engine} ${viewportWidth}px ${location} at ${fraction}: no separate downstream drawing islands`);
    assert(missingPrefix <= Math.max(2, expectedPrefix * .01), `${engine} ${viewportWidth}px ${location} at ${fraction}: drawing is one uninterrupted prefix (${missingPrefix}/${expectedPrefix} missing samples)`);
  }
  await pixelsAt(1);
}

try {
  let page;
  for (const [width, height] of [[1440, 900], [1200, 600], [1101, 900], [1100, 900], [1024, 600], [768, 900], [390, 844], [320, 568]]) {
    page = await freshPage(page, { width, height });
    await checkListings(page);
    assert.equal(await page.getByText(/Arrows point to hotels beyond/).count(), 0);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `No overflow at ${width}`);
    if (width > 1100) await checkDesktop(page, width, height);
    else await checkMobile(page);
    await page.evaluate(() => { document.activeElement?.blur(); scrollTo({ top: 0, behavior: "instant" }); });
    if ([1440, 390, 320].includes(width)) await page.screenshot({ path: `/tmp/west-hotels-${engine}-${width}.png`, fullPage: true });
    console.log(`${engine}: Hotel map and seven listings pass at ${width}px`);
  }
  await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  const a11y = await page.evaluate(async () => (await window.axe.run(document.querySelector("main"))).violations.map(({ id, nodes }) => ({ id, count: nodes.length })));
  assert.deepEqual(a11y, [], "Main content accessibility");
  const collection = await page.locator('main script[type="application/ld+json"]').evaluate((element) => JSON.parse(element.textContent));
  assert.equal(collection.mainEntity.numberOfItems, 7);
  for (const entry of collection.mainEntity.itemListElement) {
    const id = new URL(entry.url).hash;
    assert.equal(await page.locator(`${id} h2 a`).getAttribute("href"), entry.item.url);
    // Phones show the short brand name. The full name still matches the schema.
    assert.equal(await page.locator(`${id} .hotel-name-full`).textContent(), entry.item.name);
    assert(await page.locator(`${id} .hotel-name-short`).isVisible());
  }
  const factSheet = await (await fetch(`${base}/llms-full.txt`)).text();
  assert(collection.mainEntity.itemListElement.every((entry) => factSheet.includes(entry.item.name)));

  page = await freshPage(page, { width: 1440, height: 900 });
  await checkTextReflow(page);
  await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  const desktopA11y = await page.evaluate(async () => (await window.axe.run(document.querySelector("main"))).violations.map(({ id, nodes }) => ({ id, count: nodes.length })));
  assert.deepEqual(desktopA11y, [], "Desktop selected hotel accessibility with enlarged text");
  console.log(`${engine}: Enlarged text remains readable and map controls stay stable`);

  for (const width of [1440, 1101]) {
    page = await freshPage(page, { width, height: 1000 }, "no-preference");
    await page.addStyleTag({ content: ".hotel-map-picture > :not(.hotel-map-route) { visibility: hidden !important; } .hotel-map-picture { background: white !important; }" });
    for (const location of locations) await rasterRoute(page, location, width);
    console.log(`${engine}: All six routes paint one continuous prefix and finish with regular dashes at ${width}px`);
  }

  page = await freshPage(page, { width: 1440, height: 900 }, "no-preference");
  await page.locator("#hotel-marker-hyatt-place").click();
  assert(await page.locator(".hotel-note-feedback").evaluate((el) => el.getAnimations().some((animation) => animation.playState === "running")), "Selecting a hotel briefly calls attention to its details");
  await page.waitForFunction(() => document.querySelector(".hotel-route-reveal").getAnimations().every((animation) => animation.playState === "finished"));
  assert.equal(parseFloat(await page.locator(".hotel-route-reveal").evaluate((el) => getComputedStyle(el).strokeDashoffset)), 0, "Completed route stays drawn");
  await page.waitForFunction(() => document.querySelector(".hotel-note-feedback").getAnimations().every((animation) => animation.playState === "finished"));
  assert.equal(await page.locator(".hotel-note-feedback").evaluate((el) => getComputedStyle(el).opacity), "0", "The note settles without continuing to flash");
  await page.locator("#hotel-marker-hyatt-place").click();
  assert(await page.locator(".hotel-route-reveal").evaluate((el) => el.getAnimations().some((animation) => animation.playState === "running")), "Clicking the same hotel replays the quick draw");
  await page.locator(".hotel-route-reveal").evaluate((el) => { window.__previousHotelAnimation = el.getAnimations()[0]; });
  await page.locator("#hotel-marker-hilton-garden").click();
  assert(await page.evaluate(() => window.__previousHotelAnimation.playState === "idle"), "Selecting another hotel cancels the old drawing");
  await page.locator("#hotel-marker-hyatt-place").click();
  assert.equal(await page.locator(".hotel-map-route").getAttribute("data-location"), "hyatt-place", "Quick selections leave only the latest route");
  assert.equal(await page.locator(".hotel-map-route").evaluate((el) => el.getAnimations({ subtree: true }).length), 1, "Only one route animation runs after quick selection");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => document.querySelector(".hotel-route-reveal").getAnimations().length === 0);
  assert.equal(parseFloat(await page.locator(".hotel-route-reveal").evaluate((el) => getComputedStyle(el).strokeDashoffset)), 0, "Changing reduced-motion preference immediately completes the drawing");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator("#hotel-marker-hyatt-place").click();
  await page.setViewportSize({ width: 390, height: 844 });
  await checkMobile(page);
  await page.waitForFunction(() => document.querySelector(".hotel-map-route").getAnimations({ subtree: true }).length === 0);
  await page.setViewportSize({ width: 1440, height: 900 });
  assert.equal(await page.locator(".hotel-map-control:visible").count(), 7);
  assert.equal(await page.locator("#hotel-marker-hyatt-place").getAttribute("aria-pressed"), "true", "Returning to desktop preserves the selection");
  await page.waitForFunction(() => document.querySelector(".hotel-map-route").getAnimations({ subtree: true }).length === 0);
  assert.equal(parseFloat(await page.locator(".hotel-route-reveal").evaluate((el) => getComputedStyle(el).strokeDashoffset)), 0, "Desktop resize projects a complete route without replaying");

  const context = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await context.newPage();
  for (const width of [1440, 390]) {
    await staticPage.setViewportSize({ width, height: 900 });
    await staticPage.goto(`${base}/where-to-stay`);
    assert.equal(await staticPage.locator('main section[id^="hotel-"]:visible').count(), 7);
    assert.equal(await staticPage.locator('.hotel-map-card[data-active="true"]').count(), 0, "Server-rendered cards do not preselect a hotel");
    assert.equal(await staticPage.locator(".hotel-map-control:visible, .hotel-card-select:visible, .hotel-map-note:visible").count(), 0);
    assert.equal(await staticPage.locator('figure a[href^="#hotel-"]:visible').count(), width > 1100 ? locations.length : 0);
    if (width > 1100) {
      await staticPage.locator('figure a[href="#hotel-hyatt-place"]').click();
      assert(staticPage.url().endsWith("#hotel-hyatt-place"));
    } else assert.equal(await staticPage.locator(".hotel-map-mobile-pin:visible").count(), 0);
  }
  assert.deepEqual(errors, [], "No browser errors");
  console.log(`${engine}: Keyboard, accessibility, route raster, responsive resize and no-JavaScript checks pass`);
} finally {
  await browser.close();
}
