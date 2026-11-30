# Roadmap

Nothing here is promised on the site with dates. Public copy only says a shade and seating guide is "in progress", and that it won't ship until it's accurate.

## V1 (this release)

- Illustrated homepage, interactive neighborhood map with walking times, Sloan Park guide, evergreen fan guide, verified 2027 schedule with `.ics` download, plan-your-visit guide, sourced history, about/sources/legal.

## Before spring 2027 (maintenance)

- Labor situation: if a lockout delays camp, update `LaborNotice` and key dates the same day.
- Confirm game times when the club publishes them. Drop the "provisional" flag via `timesStatus` in the schedule JSON.
- Re-check ticket on-sale details. Reports said single-game tickets go on sale Dec. 4, 2026, but this wasn't verified directly, so it isn't on the site.
- Pull the 2027 A–Z guide when it's published. Update policies and `POLICY_SEASON`.
- Add pitchers-and-catchers report dates once announced.

## V2

- **Shade finder.** Needs validated stadium geometry (roof and overhang heights, seating rake), a solar position model (for example NOAA SPA), checking against photos or real observations at several dates and times, and clear uncertainty display. Planned architecture: precompute shade per section per 15 minutes for each scheduled game, store it as static JSON next to the schedule, and render it on the `SloanParkPlan` base.
- **Seating explorer.** Section polygons drawn from licensed or self-surveyed data, not copied from official seating charts. Facility proximity, and original photos where available.

## V3

- Personalized trip planner: dates to games to hotels to walking routes. Client-only state, no accounts.
- Affiliate integrations (hotels, tickets), only with clearly labeled disclosure components that are visually separate from editorial content.

## Later

- Advanced practice-field and autograph guide, based on observations and dated.
- Concessions explorer, parking guide, car-free planner, seasonal events, family activities.
- Annual archives (`/spring-training/<year>` already supports this), neighborhood development updates (UNION buildings 2–4, other proposals).
- Original photography program with releases and provenance.
- Advertising and sponsorships, only if they don't hurt credibility.
