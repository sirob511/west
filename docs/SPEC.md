# Product & design specification (v1)

## Product

An illustrated, independent destination guide to Wrigleyville West. It should be worth browsing for its own sake, and accurate enough to plan a trip with.

**Primary audiences:** Cubs fans planning a spring trip, mostly from Chicago and the Midwest. Families. Visitors already in Mesa and using a phone outdoors in bright sun.

**Principle:** five excellent pages over twenty thin ones. Every nav item leads to substantial, sourced content.

## Information architecture

| URL | Purpose | Primary search intent |
|---|---|---|
| `/` | Story, interactive map, ballpark teaser, 2027 preview, fan day, Q&A, history strip | Wrigleyville West, Cubs spring training |
| `/neighborhood` | Full map, text list of places, walking times | Wrigleyville West map, hotels near Sloan Park |
| `/sloan-park` | Layout, gates, seating and shade (club guidance only), rules, Wrigley touches, FAQ | Sloan Park seating, bag policy, parking, shade |
| `/spring-training` | Evergreen fan guide: practices, autograph etiquette, a day at the park, Cactus League parks | Cubs spring training practice fields, autographs |
| `/spring-training/2027` | Full seasonal schedule, labor notice, calendar file | Cubs spring training 2027 schedule |
| `/plan-your-visit` | Airports, car-free travel, hotels, eating, families, sun, accessibility | Phoenix airport to Sloan Park, without a car, with kids |
| `/history` | Sourced timeline | Cubs spring training history Mesa |
| `/about`, `/sources`, `/legal` | Independence, standards, source registry, privacy/terms/attribution | — |

Seasonal schedules live at `/spring-training/<year>`. Evergreen content stays at stable URLs.

## Visual identity

- **Mood:** mid-century Arizona travel poster meets baseball scorecard. Warm, editorial, handmade.
- **Palette** (in `globals.css`): paper `#fbf4e4`, sand `#eeddb8`, ink `#22252b`, night blue `#1c3550`, terracotta `#983c24`, brick `#8e2f24`, sunset `#f2b05e`, sage `#3d5a40`. All text pairs are checked for WCAG AA. Ochre and sunset are decorative on light backgrounds.
  The blue is intentionally a desert-night navy, not a team royal blue.
- **Type:** Fraunces for display (editorial serif with italic accents), Barlow for body (highway-signage warmth), Barlow Condensed for labels and eyebrows (scorecard and ticket feel). All are self-hosted through `next/font`.
- **Components:** "ticket" panels (2px ink border with an offset print shadow), double-rule scorecard dividers, baseball-stitch ornaments, ticket-stub schedule cards, arched postcard vignettes. Corners are square-ish and there's little rounding, to avoid a SaaS look.
- **Illustration system:** flat color bands, no gradients, 2–3px ink outlines on icons, the same palette everywhere. Artistic scenes are labeled "not to scale". Maps are geographically accurate and drawn in the same style.
- **Motion:** only a slow sun glow, and none at all under `prefers-reduced-motion`.

## Interaction

- Neighborhood map: SVG base plus real `<button>` pins. Category filters use `aria-pressed`. There's a live detail panel, horizontal panning on small screens (starting centered on the ballpark), and a full text alternative below.
- Schedule filter: every row is server-rendered and the client toggle only hides rows, so content stays crawlable and works without JavaScript.
- Mobile nav uses `<details>`, with no JavaScript.

## Non-goals for v1

Shade prediction, a seating explorer, a trip planner, affiliate links, ads and newsletters. See `ROADMAP.md`.
