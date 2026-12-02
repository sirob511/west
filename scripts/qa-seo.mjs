// Verify crawlable HTML, metadata, structured data and the plain-text guide exports.
// Run against a production server: npm run qa:seo -- http://localhost:3000
import { chromium } from "playwright";

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const supportingPages = new Set(["/about", "/sources", "/legal"]);
const normalize = (value = "") => value.replace(/\s+/g, " ").trim();
const canonicalUrl = (value) => new URL(value).href.replace(/\/$/, "");
const localUrl = (value) => {
  const url = new URL(value, base);
  return `${base}${url.pathname}${url.search}`;
};

async function get(path) {
  const response = await fetch(localUrl(path), {
    headers: { "User-Agent": "Googlebot" },
    signal: AbortSignal.timeout(30_000),
  });
  check(response.status === 200, `${path}: HTTP ${response.status}`);
  return response;
}

function schemaNodes(value) {
  if (Array.isArray(value)) return value.flatMap(schemaNodes);
  if (!value || typeof value !== "object") return [];
  return [value, ...Object.values(value).flatMap(schemaNodes)];
}

const sitemap = await (await get("/sitemap.xml")).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
check(urls.length === 19, `Sitemap: expected 19 public pages, found ${urls.length}`);
check(new Set(urls).size === urls.length, "Sitemap: duplicate URLs");
for (const path of ["/neighborhood/print", "/og-card", "/my-trip", "/experiences"]) {
  check(!urls.some((url) => new URL(url).pathname === path), `Sitemap includes utility or retired route ${path}`);
}
if (!urls.length) throw new Error("Sitemap contains no public pages to check");

const origin = new URL(urls[0]).origin;
const websiteId = `${origin}/#website`;
const publisherId = `${origin}/#publisher`;
const htmlPages = await Promise.all(urls.map(async (url) => ({ url, html: await (await get(url)).text() })));
const browser = await chromium.launch();
const context = await browser.newContext({ javaScriptEnabled: false });
const page = await context.newPage();
const titles = new Set();
const descriptions = new Set();
const images = new Set();
let visitorFaqs = [];
let awayParks = [];

try {
  // Loading the fetched markup with JavaScript disabled checks server output,
  // including metadata for crawlers that never hydrate the React application.
  await page.route("**/*", (route) => route.abort());
  for (const { url, html } of htmlPages) {
    const path = new URL(url).pathname;
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    const data = await page.evaluate(() => {
      const text = (element) => (element?.textContent || "").replace(/\s+/g, " ").trim();
      const meta = (name) => document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.content || "";
      const linkText = (element) => {
        const copy = element?.cloneNode(true);
        copy?.querySelectorAll(".sr-only, .external-link-cue").forEach((node) => node.remove());
        return text(copy);
      };
      return {
        title: document.title,
        description: meta("description"),
        canonical: document.querySelector('link[rel="canonical"]')?.href || "",
        robots: meta("robots"),
        og: { title: meta("og:title"), description: meta("og:description"), url: meta("og:url"), image: meta("og:image"), alt: meta("og:image:alt") },
        twitter: { title: meta("twitter:title"), description: meta("twitter:description"), image: meta("twitter:image"), card: meta("twitter:card") },
        schemas: [...document.querySelectorAll('script[type="application/ld+json"]')].map((node) => node.textContent),
        faqs: [...document.querySelectorAll(".faq-list > article")].map((article) => ({
          question: text(article.querySelector(":scope > h2, :scope > h3")),
          answer: [...article.querySelectorAll(":scope > p")].map(text).join(" "),
        })),
        parks: [...document.querySelectorAll(".away-park")].map((article) => ({
          id: article.id,
          name: linkText(article.querySelector("h2 a")),
          minutes: Number(text(article.querySelector(".away-drive strong")).match(/[\d.]+/)?.[0]),
          miles: Number(text(article.querySelector(".away-location")).match(/([\d.]+)\s+miles/)?.[1]),
          address: text(article.querySelector(".away-address")),
          officialUrl: article.querySelector("h2 a")?.href,
        })),
      };
    });

    check(Boolean(data.title.trim()) && !titles.has(data.title), `${path}: missing or duplicate title`);
    check(Boolean(data.description.trim()) && !descriptions.has(data.description), `${path}: missing or duplicate description`);
    check(!data.title.includes("\u2014"), `${path}: title contains an em dash`);
    if (!supportingPages.has(path)) {
      check(/Cubs Spring Training/i.test(data.title), `${path}: title must identify Cubs Spring Training`);
    }
    titles.add(data.title);
    descriptions.add(data.description);
    check(data.canonical && canonicalUrl(data.canonical) === canonicalUrl(url), `${path}: canonical does not match sitemap`);
    check(data.og.url && canonicalUrl(data.og.url) === canonicalUrl(url), `${path}: OG URL does not match canonical`);
    check(Boolean(data.og.title) && data.title === data.og.title, `${path}: document and social titles disagree`);
    check(data.description === data.og.description && data.og.description === data.twitter.description, `${path}: social descriptions disagree`);
    check(data.og.title === data.twitter.title, `${path}: OG and Twitter titles disagree`);
    check(Boolean(data.og.image) && data.og.image === data.twitter.image, `${path}: OG and Twitter images disagree`);
    check(Boolean(data.og.alt) && data.twitter.card === "summary_large_image", `${path}: social image alt or large-image card missing`);
    const robots = data.robots.toLowerCase().split(/\s*,\s*/);
    check(robots.includes("index") && robots.includes("follow") && !robots.includes("noindex") && !robots.includes("nofollow"), `${path}: public page must be indexable and followable`);
    if (data.og.image) images.add(data.og.image);

    const nodes = [];
    for (const raw of data.schemas) {
      try { nodes.push(...schemaNodes(JSON.parse(raw))); }
      catch { check(false, `${path}: invalid JSON-LD`); }
    }
    const website = nodes.filter((node) => node["@type"] === "WebSite");
    const publisher = nodes.filter((node) => node["@type"] === "Organization" && node["@id"] === publisherId);
    check(website.length === 1 && website[0]["@id"] === websiteId && website[0].publisher?.["@id"] === publisherId && canonicalUrl(website[0].url) === origin, `${path}: missing or inconsistent WebSite identity`);
    check(publisher.length === 1 && Boolean(publisher[0].name) && Boolean(publisher[0].description) && canonicalUrl(publisher[0].url) === origin, `${path}: missing or inconsistent publisher identity`);

    const faqPages = nodes.filter((node) => node["@type"] === "FAQPage");
    const questions = faqPages.flatMap((faq) => faq.mainEntity || []);
    for (const question of questions) {
      check(question["@type"] === "Question" && Boolean(question.name) && question.acceptedAnswer?.["@type"] === "Answer" && Boolean(question.acceptedAnswer?.text), `${path}: incomplete FAQ structured data`);
    }
    if (data.faqs.length) {
      check(questions.length === data.faqs.length, `${path}: visible and structured FAQ counts differ`);
      for (const faq of data.faqs) {
        const question = questions.find((item) => normalize(item.name) === faq.question);
        check(question && normalize(question.acceptedAnswer?.text) === faq.answer, `${path}: FAQ markup differs from visible answer for ${faq.question}`);
      }
    }
    if (path === "/plan-your-visit") {
      visitorFaqs = data.faqs;
      check(visitorFaqs.length === 8 && faqPages.length === 1, "Visitor essentials: expected eight visible, structured answers");
    }

    if (path === "/spring-training") {
      awayParks = data.parks;
      const collection = nodes.find((node) => node["@type"] === "CollectionPage" && node.url === url);
      const list = collection?.mainEntity;
      const entries = list?.itemListElement || [];
      check(list?.["@type"] === "ItemList" && list.numberOfItems === 9 && entries.length === 9 && awayParks.length === 9, "Away ballparks: expected nine visible and structured destinations");
      for (const [index, park] of awayParks.entries()) {
        const entry = entries[index];
        const stadium = entry?.item;
        check(/^ballpark-venue-\d+$/.test(park.id) && entry?.url === `${url}#${park.id}`, `Away ballparks: missing stable anchor for ${park.name}`);
        check(entry?.["@type"] === "ListItem" && entry.position === index + 1 && stadium?.["@type"] === "StadiumOrArena" && stadium.name === park.name, `Away ballparks: structured order or name differs at ${index + 1}`);
        check(stadium?.address === park.address && stadium?.url === park.officialUrl, `Away ballparks: address or official URL differs for ${park.name}`);
        check(Number.isFinite(stadium?.geo?.latitude) && Number.isFinite(stadium?.geo?.longitude), `Away ballparks: missing coordinates for ${park.name}`);
        check(Number.isFinite(park.minutes) && Number.isFinite(park.miles) && new RegExp(`\\b${park.minutes}\\s*(?:minutes|min)\\b`).test(stadium?.description || "") && new RegExp(`\\b${park.miles}\\s*miles\\b`).test(stadium?.description || ""), `Away ballparks: drive estimate differs for ${park.name}`);
        check(index === 0 || park.minutes >= awayParks[index - 1].minutes, "Away ballparks: visible destinations are not ordered by drive time");
      }
    }
    console.log(`Checked server metadata and structured data: ${path}`);
  }
} finally {
  await browser.close();
}

const [summaryResponse, fullResponse, robotsResponse] = await Promise.all([get("/llms.txt"), get("/llms-full.txt"), get("/robots.txt")]);
const [summary, full, robots] = await Promise.all([summaryResponse.text(), fullResponse.text(), robotsResponse.text()]);
const guideList = summary.match(/## Guide pages\s*\n([\s\S]*?)(?=\n## |$)/)?.[1] || "";
const guideUrls = [...guideList.matchAll(/\[[^\]]+\]\((https?:\/\/[^)]+)\)/g)].map((match) => canonicalUrl(match[1]));
check(guideUrls.length === urls.length, "llms.txt: guide list does not cover the sitemap exactly");
for (const url of urls) check(guideUrls.filter((guideUrl) => guideUrl === canonicalUrl(url)).length === 1, `llms.txt: ${url} must appear once in the guide list`);
for (const park of awayParks) check(full.includes(park.name), `llms-full.txt: missing ${park.name}`);
for (const faq of visitorFaqs) check(normalize(full).includes(faq.question) && normalize(full).includes(faq.answer), `llms-full.txt: missing visitor answer for ${faq.question}`);
check(/User-agent:\s*\*/i.test(robots) && /Allow:\s*\//i.test(robots) && !/Disallow:\s*\//i.test(robots), "Production robots.txt must allow crawling");
check(robots.includes(`${origin}/sitemap.xml`), "robots.txt: missing canonical sitemap URL");

for (const image of images) {
  const response = await get(image);
  check(response.headers.get("content-type")?.startsWith("image/"), `Social artwork is not an image: ${image}`);
  await response.arrayBuffer();
}

if (failures.length) {
  for (const failure of failures) console.error(`✗ ${failure}`);
  console.error(`\n${failures.length} SEO check(s) failed.`);
  process.exitCode = 1;
} else {
  console.log(`\nSEO checks passed: ${urls.length} public pages, nine away ballparks, eight visitor answers and ${images.size} social image(s).`);
}
