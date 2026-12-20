# Engineer ProfilePage date correction

Graphify traced `engineerContentModified` (graph location `lib/engineer-profile-content.ts:L9`, current source under `src/`) to the shared structured-data generator. Live inspection confirmed all ten engineers in English and Korean emitted `dateModified: "2026-12-17"`.

Google specifies ProfilePage `dateModified` and `dateCreated` as optional DateTime properties: https://developers.google.com/search/docs/appearance/structured-data/profile-page. The historical revision supplies a day only. Neither a verified edit time nor its timezone is recorded; the later release commit is not evidence of that edit's timestamp.

The shared generator now omits unverified profile dates. `src/lib/profile-dates.ts` holds an initially empty verified-date register and validates future entries: full calendar date, time, explicit timezone, and modification no earlier than creation. Verified dates retain their original timezone. No creation or publication dates were invented. The known day-level sitemap lastmod remains valid and unchanged. Article dates use separate existing logic and were not altered.

Validation before push:

- All 20 production JSON-LD payloads captured as a baseline.
- TypeScript, zero-warning ESLint and optimized Next.js build passed (202 generated pages).
- All 20 locally served profiles passed JSON parsing, ProfilePage/mainEntity/Person/name, dates, canonical, locale and booking checks. All profile JSON-LD date fields were inspected; neither dateCreated nor datePublished was present.
- Existing engineer SEO checks passed all 20 pages, both directories, unique metadata, portraits, booking links and unknown-profile 404.
- Existing profile safeguards, names, photographs, pricing, filters, bilingual booking/email tests and mocked notification/date tests passed.

Run `AUDIT_BASE=https://onsiteitdesk.com node scripts/verify-profile-dates.mjs` after deployment to check every production profile and compare visible content and non-date JSON-LD with the captured baseline. Local evidence is in `verification/profile-dates/` (ignored by Git).

These are automated checks against Google's documented requirements; no Google Rich Results Test or authenticated Search Console validation run is claimed. Search Console status requires Google to recrawl the corrected pages. No Netlify credit verification was performed.
