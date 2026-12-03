# Search and machine-readable guide information

`src/data/guide-pages.ts` is the catalog of canonical public pages. It supplies page titles and descriptions, canonical and social URLs, the XML sitemap, and the guide links in `/llms.txt` and `/llms-full.txt`. The main menu remains a separately curated presentation; all public guides belong in both.

Titles should give readers a specific reason to open the page: a useful answer, a practical benefit or a story the page actually tells. Lead with recognizable subjects such as the Cubs or Sloan Park when useful, without forcing the phrase "Cubs Spring Training" into every title. Use no em dashes. Keep "Do I Need a Rental Car" in the first person. Short visible headings and menu labels can remain distinct from the fuller browser and sharing titles.

When adding, renaming or substantially changing a guide:

1. Update its catalog entry and call `pageMetadata({ path })` from the page. Keep the title and description specific to its visible purpose. Update `lastModified` for a substantive content, metadata or structured-data edit; never use the build time.
2. Keep utility pages and redirects out of the catalog. Print views and social-card previews are not indexable. Production allows crawling; Vercel previews disallow crawling and receive `noindex, nofollow` metadata.
3. Describe only visible content in JSON-LD. Page-level collection names and article headlines come from `getGuidePage(path).title` so they match the browser and sharing titles. Visitor essentials uses `visitor-questions.ts` for its HTML, FAQ schema and plain-text answers. The away-game guide, its ordered stadium schema, and the full fact sheet use the same park facts and route estimates. Keep the stable `ballpark-<venue id>` anchors when changing the guide.
4. Keep verification dates separate from page edits. `springStatus.published` is the original publication date; `checked` changes only after reviewing the linked reporting. Ballpark facts and policy sources retain their own dates in the full fact sheet.
5. If a guide has its own social image, add the image dimensions and useful alt text in the catalog. The sitemap also includes that image. Other guides inherit the shared Wrigleyville West card.

Shared WebSite and publisher Organization data identify this independent guide, not the Cubs or a venue operator. The manifest uses the same site name and description. AI-readable text supplements the server-rendered HTML and standard metadata; it does not imply special ranking or indexing treatment.

Run `npm run qa:seo -- http://localhost:3000` against a running production build to check every sitemap page, canonical and social tags, server-rendered structured data, visible FAQ/ballpark agreement, and exact title consistency in both plain-text guide indexes. Run the normal build, lint and type checks before publishing. Check social platforms separately when refreshing cached previews.
