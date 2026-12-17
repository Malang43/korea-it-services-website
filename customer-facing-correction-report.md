# Customer-facing engineer and service acceptance

16 December 2026. **Passed on the owner-started local production server at http://127.0.0.1:3103/.** No commit, push, deployment, database mutation, article approval or real email was performed. The server remains running for owner review.

## Why the earlier changes were not visible

The original server was serving its latest completed build (`toWMwyCsrFc6HX7LqJrPA`), so the original issue was not a stale browser cache. The homepage's `EngineerSection` still used the compact `ProfileCard` and old `ProfileInformation` popup in `featured-engineers.tsx`. The expanded mini-CV renderer was connected only to standalone profile pages. Earlier direct-route checks did not cover that homepage interaction. Language information was also below the short summary and skill list.

Service details existed in the active `PlatformPage`, but followed the older capabilities and FAQ sections; the first expanded network section began about 1,676px down the page. The homepage service popup retained its short list. The correction connects expanded capabilities inside the existing visible capabilities section and updates the actual homepage service popup.

## Correction now visible

`engineerPresentation()` produces a shared public view of the established engineer record, bilingual summary and approved CV extensions. Homepage cards, directory cards, expanded popups and standalone profiles use that projection and the shared language/CV renderers. Both verification and publication approval are required before optional CV facts reach client props.

Languages now appear immediately below classification/location and before the summary. Each language has an individual proficiency value when confirmed. No exact levels have yet been confirmed for the ten engineers, so the interface explicitly shows “Level not yet confirmed” or its Korean equivalent. No Native/Advanced level, years, client, employer, project or qualification was invented. Missing years/project/qualification sections remain withheld. The individual owner requirements remain in `engineer-mini-cv-verification-requirements.csv`.

The actual View Profile popup now includes the full bilingual professional summary, categorized skill descriptions, language details, existing pricing, original engineer-specific booking link and a full-profile link. Approved experience/projects/qualifications use the shared conditional sections. Names, photographs, original rates, premium/reputation gates and booking identities are preserved.

Detailed service content, technical icons, equipment/platform requirements, enterprise scenarios and procedures are inside the existing capabilities section. Planning, pricing and service-specific expandable FAQs remain visible on the page. The homepage service dialog also exposes detailed scope and preparation. Seven existing URLs cover eight categories in each language, retaining the Rack & Stack anchor.

## Actual browser acceptance

Current running build: **`lXl0NNSN5Ss-Xu07wK3Xr`**, matched to `.next/BUILD_ID` through the served homepage HTML in both languages. No additional rebuild is pending.

| Check | Result |
| --- | --- |
| Homepage → View All Engineers → actual cards | All 10 engineers in EN and KO; languages immediately below classification; original pricing |
| Actual View Profile → expanded popup | 20 bilingual desktop interactions; complete summary and categorized skills; original booking link |
| Mobile homepage → directory → popup | All 10 in both languages at 390px; no dialog horizontal overflow |
| Popup → Full profile page | All 20 localized pages; summary equality, one H1, canonical and EN/KO alternates |
| Dedicated engineer directory | All 10 shared cards in each language |
| Homepage → service directory → service card | All 14 localized pages; full authored scope inside the original capabilities section |
| Service FAQs and mobile layout | Expandable planning FAQs work; all 14 pages without mobile horizontal overflow |
| Homepage service popup | Expanded technical content verified in EN and KO |
| Browser errors | Zero JavaScript or hydration errors |
| Separate actual content/SEO checks | All 34 profile/service routes; 16 localized service categories; authored text, metadata and schema |

Evidence: `verification/customer-facing-correction/after/results.json`, `verification/mini-cv/runtime/content-seo.json`, and `verification/customer-facing-correction/shared-model.json`. Relevant TypeScript, focused lint and engineer/booking/email safeguards also passed. No forms were submitted by the navigation tests.

## Actual before and after screenshots

Open [the screenshot index](verification/customer-facing-correction/gallery.html). It contains 24 original running-site screenshots, 124 after-navigation screenshots and four additional desktop/mobile homepage card screenshots. These are actual browser captures of the owner-started website, not standalone component previews. Representative card, popup top/skills, Korean mobile popup and service captures were also visually inspected.

- [Before: original compact popup](verification/customer-facing-correction/before/en-oit-f8b2a288be87-popup.png)
- [After: expanded popup](verification/customer-facing-correction/after/en-oit-f8b2a288be87-popup-top.png)
- [After: categorized skills](verification/customer-facing-correction/after/en-oit-f8b2a288be87-popup-skills.png)
- [After: homepage cards](verification/customer-facing-correction/after/en-homepage-engineer-cards-1440.png)
- [After: Korean mobile popup](verification/customer-facing-correction/after/ko-oit-4658e29dc34b-mobile-popup.png)
- [After: Korean visible service capabilities](verification/customer-facing-correction/after/ko-network-infrastructure-capabilities.png)

## Release boundaries

Local customer-facing acceptance is complete. Owner technical/Korean wording review and individual personal-fact evidence are still required. External verification, production credentials/credits and final consolidated release authorization remain separate dependencies in the 68-row tracker. These tests make no claim about production CDN behavior, actual crawler visits or indexing. No sitemap URLs were added by this correction. Existing security, CMS records, Supabase keys/schema, official branding and pricing functionality were preserved.
