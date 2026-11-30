// Integration checks for the destination guide's actual planning flow.
// Run against the local preview: node scripts/qa-guide.mjs http://localhost:3000
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const base = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch();
const schedule = JSON.parse(
  await readFile(
    new URL("../src/data/schedule-2027.json", import.meta.url),
    "utf8",
  ),
);
const homeGames = schedule.games.filter((game) => game.home);
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of process.argv.includes("--interactions-only")
    ? []
    : [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/neighborhood",
      "/sloan-park",
      "/plan-your-visit",
      "/spring-training",
      "/spring-training/2027",
      "/history",
      "/my-trip",
      "/do-you-need-a-car",
      "/watch-practice",
      "/spring-training-with-a-dog",
    ]) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      const bounds = await page.evaluate(() => ({
        page: document.documentElement.scrollWidth,
        viewport: innerWidth,
      }));
      assert(
        bounds.page <= bounds.viewport + 1,
        route + " overflows at " + width + "px",
      );
      assert.equal(await page.locator("h1").count(), 1);
    }
    console.log("✓ Layout and headings at " + width + "px");
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base + "/my-trip", { waitUntil: "networkidle" });
  await page.getByLabel("Who’s coming?").selectOption("baseball");
  assert.match(
    await page.locator(".itinerary-context").innerText(),
    /flexible practice morning/,
  );
  await page.getByLabel("First day in Mesa").fill("2027-02-19");
  await page.getByLabel("Days to plan").selectOption("2");
  assert.equal(await page.locator(".itinerary-day").count(), 2);
  assert.match(
    await page.locator(".itinerary-day").first().innerText(),
    /Hohokam Stadium/,
  );
  assert.match(
    await page.locator(".itinerary-day").nth(1).innerText(),
    /Cincinnati Reds/,
  );
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(
    await page.getByLabel("First day in Mesa").inputValue(),
    "2027-02-19",
  );
  await page.goto(base + "/autographs", { waitUntil: "networkidle" });
  await page
    .getByRole("button", { name: "Add to my trip: Autographs", exact: true })
    .click();
  await page.goto(base + "/my-trip", { waitUntil: "networkidle" });
  assert.equal(
    await page
      .getByRole("button", { name: "In my trip: Autographs" })
      .getAttribute("aria-pressed"),
    "true",
  );
  await page
    .getByRole("button", { name: "Copy trip link", exact: true })
    .click();
  const shared = await page.locator(".share-link input").inputValue();
  assert.match(shared, /arrival=2027-02-19/);
  const fresh = await browser.newPage();
  await fresh.goto(shared, { waitUntil: "networkidle" });
  assert.equal(
    await fresh.getByLabel("First day in Mesa").inputValue(),
    "2027-02-19",
  );
  assert.equal(
    await fresh.getByLabel("Who’s coming?").inputValue(),
    "baseball",
  );
  await fresh.close();
  await page.goto(
    base +
      "/my-trip?trip=1&arrival=2027-01-03&days=5&party=family&transport=walk&experiences=game,dog",
    { waitUntil: "networkidle" },
  );
  assert.equal(await page.locator(".itinerary-day").count(), 5);
  assert.match(
    await page.locator(".itinerary-day").first().innerText(),
    /Outside the published/,
  );
  assert.match(
    await page.locator(".itinerary-day").first().innerText(),
    /cooler morning walk together/,
  );
  await page.goto(
    base +
      "/my-trip?trip=1&arrival=garbage&days=99&party=garbage&transport=garbage&experiences=invalid",
    { waitUntil: "networkidle" },
  );
  assert.equal(
    await page.getByLabel("First day in Mesa").inputValue(),
    "2027-02-20",
  );
  assert.equal(await page.locator(".itinerary-day").count(), 3);
  assert.match(await page.locator(".planner-note").innerText(), /blank page/);
  await page.emulateMedia({ media: "print" });
  assert.equal(await page.locator(".itinerary-day:visible").count(), 3);
  assert.equal(await page.locator(".planner-controls:visible").count(), 0);
  await page.emulateMedia({ media: "screen" });
  const pdf = await page.request.get(
    base + "/downloads/wrigleyville-west-map.pdf",
  );
  assert.equal(pdf.status(), 200);
  assert.equal((await pdf.body()).subarray(0, 5).toString(), "%PDF-");
  console.log(
    "✓ Planner dates, schedule matching, persistence, experience saving, shared links, invalid inputs, dog plan, printing and map download",
  );
  const restricted = await browser.newPage();
  restricted.on("pageerror", (error) => errors.push(error.message));
  await restricted.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage blocked", "SecurityError");
      },
    });
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: () => Promise.reject(new Error("Clipboard blocked")),
      },
    });
  });
  await restricted.goto(base + "/my-trip", { waitUntil: "networkidle" });
  await restricted.getByLabel("Days to plan").selectOption("5");
  assert.equal(await restricted.locator(".itinerary-day").count(), 5);
  await restricted
    .getByRole("button", { name: "Copy trip link", exact: true })
    .click();
  await restricted
    .getByRole("status")
    .filter({ hasText: "Select and copy" })
    .waitFor();
  assert.match(
    await restricted.getByLabel("Your trip link").inputValue(),
    /days=5/,
  );
  await restricted.close();
  const corrupted = await browser.newPage();
  await corrupted.addInitScript(() =>
    localStorage.setItem("wvw-trip-v1", "invalid-json"),
  );
  await corrupted.goto(base + "/my-trip", { waitUntil: "networkidle" });
  assert.equal(
    await corrupted.getByLabel("First day in Mesa").inputValue(),
    "2027-02-20",
  );
  assert.equal(await corrupted.locator(".itinerary-day").count(), 3);
  await corrupted.close();
  const splitDate = schedule.games.find(
    (game) =>
      game.home &&
      schedule.games.some((other) => other.date === game.date && !other.home),
  )?.date;
  assert(splitDate, "Schedule contains a home/away split-squad day to verify");
  await page.goto(
    base + `/my-trip?trip=1&arrival=${splitDate}&days=2&experiences=game`,
    { waitUntil: "networkidle" },
  );
  assert.match(
    await page.locator(".itinerary-day").first().innerText(),
    /Choose one game/,
  );
  assert.equal(
    await page
      .locator(".itinerary-day")
      .first()
      .locator(".itinerary-game")
      .count(),
    2,
  );
  console.log(
    "✓ Blocked storage and clipboard, corrupted saved data, and split-squad choices",
  );
  await page.goto(base + "/sloan-park", { waitUntil: "networkidle" });
  await page
    .getByRole("button", { name: "A blanket on the lawn", exact: true })
    .click();
  assert.match(
    await page.locator(".seat-description").innerText(),
    /Lawn.*berm/is,
  );
  assert.match(await page.locator(".shade-note").innerText(), /full sun/);
  await page
    .getByRole("button", { name: "Close to the action", exact: true })
    .click();
  assert.match(
    await page.locator(".seat-description").innerText(),
    /INFIELD BOX/i,
  );
  await page.getByLabel("Mobile tickets loaded", { exact: true }).check();
  await page.getByLabel("Refillable water bottle", { exact: true }).check();
  assert.match(await page.locator(".packing-heading").innerText(), /2 \/ 8/);
  await page.getByText("Bags", { exact: true }).click();
  assert.match(
    await page.locator("details[open]").first().innerText(),
    /16 × 16 × 8/,
  );
  console.log("✓ Seat choices, packing checklist and rule disclosures");
  await page.goto(base + "/neighborhood", { waitUntil: "networkidle" });
  for (const button of await page.locator(".map-filters button").all()) {
    if ((await button.innerText()) === "All places") continue;
    await button.click();
  }
  assert.equal(await page.locator(".map-pins button").count(), 0);
  await page
    .getByRole("button", { name: "Show all places", exact: true })
    .click();
  assert.equal(await page.locator(".map-pins button").count(), 10);
  const hotel = page.getByRole("button", { name: /5\. Courtyard Mesa/ });
  await hotel.focus();
  await page.keyboard.press("Enter");
  assert.match(
    await page.locator(".map-place-panel").innerText(),
    /Courtyard Mesa/,
  );
  assert.match(
    await page.locator(".map-place-panel .booking-link a").getAttribute("href"),
    /marriott.com/,
  );
  await page.getByRole("button", { name: /7\. Riverview Park/ }).click();
  assert.match(
    await page.locator(".map-place-panel img").getAttribute("alt"),
    /Riverview Lake/,
  );
  await page.getByRole("button", { name: "Parks", exact: true }).click();
  assert.doesNotMatch(
    await page.locator(".map-place-panel h3").innerText(),
    /Riverview/,
  );
  console.log(
    "✓ Filters recover from empty state, keyboard selection, photos and hotel booking",
  );
  await page.goto(base + "/spring-training/2027", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /At Sloan Park/ }).click();
  assert.equal(
    await page.locator("tr[data-home]:visible").count(),
    homeGames.length,
  );
  assert.equal(await page.locator('tr[data-home="false"]:visible').count(), 0);
  const calendar = await page.request.get(
    base + "/spring-training/2027/cubs-spring-training-2027.ics",
  );
  assert.equal(calendar.status(), 200);
  assert.equal(
    ((await calendar.text()).match(/BEGIN:VEVENT/g) || []).length,
    homeGames.length,
  );
  console.log(
    "✓ Schedule filtering and calendar download agree with game data",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.locator(".mobile-nav summary").click();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".mobile-nav").getAttribute("open"), null);
  await page.locator(".mobile-nav summary").click();
  await page
    .locator(".mobile-menu")
    .getByRole("link", { name: "Plan your trip", exact: true })
    .click();
  await page.waitForURL(base + "/plan-your-visit");
  await page.waitForFunction(
    () => !document.querySelector(".mobile-nav")?.open,
  );
  assert.equal(await page.locator(".mobile-nav").getAttribute("open"), null);
  console.log("✓ Mobile menu navigates, closes and supports Escape");
  await page.goto(base + "/neighborhood", { waitUntil: "networkidle" });
  await page
    .locator(".map-place-picker")
    .getByRole("button", {
      name: "Sheraton Mesa Hotel at Wrigleyville West",
      exact: true,
    })
    .click();
  assert.match(
    await page.locator(".map-place-panel h3").innerText(),
    /Sheraton/,
  );
  console.log("✓ Mobile place picker opens the selected hotel");
  assert.deepEqual(errors, [], "No browser runtime errors");
  console.log("All destination-guide interaction checks passed.");
} finally {
  await browser.close();
}
