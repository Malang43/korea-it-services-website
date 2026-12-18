# Daily publishing — final local validation

17 December 2026. Current local production build: `iyzbhlZkin5nrCn0bOYvj`. All checks below passed.

| Check | Result |
|---|---|
| TypeScript, full lint, local production build | Pass; 202 generated outputs; no remote Netlify build/deployment |
| Proposed calendar | 30 consecutive dates; 60 language versions; weekends included; 18 Dec–16 Jan |
| Automatic continuing cadence | Tuesday/Friday after day 30; 19/22 Jan first proposed slots |
| Calendar boundaries | Explicit-zone rejection, invalid date/time, inclusive activation/exclusive release, delayed release, year/leap transitions |
| Approval and safety | Both translations, integrity digest, named language/technical reviews, agreed sequence, no stale reviewed calendar |
| CMS handlers | Actual handler with in-memory CMS/cache mocks: authentication/origin, revisions, activation/readback, idempotency, defaults/history preservation |
| Duplicate/history protection | Current and historical published records, already scheduled records, occupied slots, conflicting launches, preserved timestamps |
| Same-build HTTP publication | Before: EN/KO 404 and empty RSS; due: both 200, listing/RSS visible; withdrawal: both private again; no rebuild |
| Canonical/hreflang | Due EN/KO pages retain exact production canonical URLs and paired language alternates |
| Sitemap | Publication/indexing gates; 104 static routes; 166 with thirty synthetic due bilingual topics; future/draft/private exclusions |
| CMS browser | Proposed calendar, disabled activation until reviews, checkbox reset on date change, synthetic readback; 1440/390px; 2 axe WCAG scans with zero violations |
| Editorial structure | 30 unchanged pairs, 250 contextual links, 17 reference URLs; existing asset and approved profile references; no duplicate long filler paragraphs |
| Photo presentation | Existing 17 topic uses of owner technical photos retained; new safe library selectable; hero/card/inline image titles and alts |
| Production protection | Local production-target write attempts and three mutation test entrypoints blocked before network; real CMS writes 0 |
| Protected files | Both article packages, identities and pricing hashes unchanged |

All CMS activation examples used synthetic review identities in memory or intercepted browser requests. No real reviewer identity was fabricated, no real article was approved/scheduled and no production record was changed. The HTTP publication boundary was an accelerated synthetic local timestamp, not the proposed live calendar or a production release. The local indexing gate remained closed; due/future bilingual sitemap behavior was validated separately against the actual sitemap-entry generator.

Human English/Korean/technical review and actual production delivery/CDN acceptance are explicitly pending documented evidence and later owner authorization; automated structural/accessibility checks do not replace those reviews.

Evidence:

- [Calendar](verification/daily-publishing/calendar.json)
- [Unit and safety results](verification/daily-publishing/unit-results.json)
- [CMS handler results](verification/daily-publishing/handler-results.json)
- [Browser and axe results](verification/daily-publishing/browser-results.json)
- [Same-build scheduled HTTP results](verification/publishing-strategy/scheduled-http-tests.json)
- [Editorial readiness results](verification/daily-publishing/editorial-results.json)
- [Production-target protection](verification/final-release/production-target-protection.json)
- [Desktop proposed calendar screenshot](verification/daily-publishing/admin-proposed-calendar-1440.png)
- [Mobile proposed calendar screenshot](verification/daily-publishing/admin-proposed-calendar-390.png)
- [Synthetic launch readback screenshot](verification/daily-publishing/admin-synthetic-launch-readback.png)

No SQL writes, production API mutations, environment-file edits, purchases, repository pushes or deployments were performed.

Additional final checks cover legacy approved schedules without the newer scheduling-state field and the padded, keyboard-accessible CMS calendar table.
