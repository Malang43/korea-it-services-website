# Onsite IT Desk - targeted local design review

27 December 2026, Asia/Karachi. **Ready for final visual review; all ten engineers now have ten owner-verified and approved skills.** No new Git commit, push, deployment, production data change or purchase occurred. The production site remains at commit 2e1042e17ddf249be1669b0d64c07d04480eb9a4.

## Review links and final approval

- [Final consolidated ten-engineer skills table](engineer-skills-consolidated-review.md).
- Interactive local site: http://127.0.0.1:3122/ and http://127.0.0.1:3122/ko/.
- [Before/after screenshot gallery](verification/targeted-design-review/review.html). The gallery includes both actual map languages, every engineer card on desktop/mobile, all ten mobile cards, emergency support with the footer, and full desktop/mobile homepages in both website languages.
- [One consolidated outstanding-skills table](engineer-skills-outstanding-approval.md). All seventy additions were confirmed as real capabilities and approved for bilingual publication by the owner on 27 December 2026. The consolidated final table is engineer-skills-consolidated-review.md.

The supplied attachment contained the text brief but no three image files. Current production browser captures provide the before baseline. All screenshots are real browser renders. Refreshed Android Chrome user-agent captures at 360, 390 and 430px are included in the gallery; no horizontal overflow was found. Mobile widths are emulations, not physical phones; full-page inspection captures paint offscreen content. Lighthouse runs separately without those screenshot overrides.

## Geographic coverage map

Replaced fixed-label raster tiles with MapLibre GL JS 6.23.1 and a muted OpenFreeMap Positron vector basemap. English is the default on both website languages. The independent English / 한국어 control changes actual vector geographical labels, city labels, cluster captions, popups, controls and legend; it does not change the website language. Roads also use language-aware vector name fields at detailed zoom levels. No CSS translation of raster labels is used.

The national view includes South Korea and Jeju. Neighboring country/city labels and POI clutter are removed, roads are simplified, and nearby cities cluster rather than overlap around Seoul, Incheon, Suwon and Pyeongtaek. Distinct blue/outlined markers and a selected state distinguish confirmed published service locations from request-based coverage. Clusters count cities, not engineers. Selecting a city opens its relevant engineer profiles and booking link; the side list remains accessible. Gyeonggi-do uses Suwon only as a provincial reference, with the existing explanation retained. Points are not offices, stationed engineers or guaranteed response times.

The renderer, stylesheet, single versioned same-origin worker, vector tiles and map glyphs load only near coverage. Initial homepage checks recorded zero map provider/worker requests in all six final mobile Lighthouse runs and all twelve viewport cases. Unused raster background and sprite atlas resources are removed. Popups scroll within bounded mobile/desktop heights; keyboard-reachable booking links and expanded-popup accessibility passed. Unsupported/unavailable map delivery retains the local outline and location/profile list fallback.

OpenFreeMap's public instance allows free commercial use without registration or API keys, with no SLA; [provider details](https://openfreemap.org/) and [integration guide](https://openfreemap.org/quick_start/). Attribution remains visible. MapLibre, map-style and font license notices are retained under public/maps/ and [the license register](public/licenses/coverage-vector-map.json). [MapLibre label reference](https://maplibre.org/maplibre-gl-js/docs/examples/display-and-style-rich-text-labels/) and [clustering reference](https://maplibre.org/maplibre-gl-js/docs/examples/create-and-style-clusters/).

## Engineer cards and evidence boundary

Cards use three columns from 1200px, two from 701-1199px and one at 700px or narrower. The horizontal carousel and its scrolling controls are removed. The homepage shows six featured engineers in two complete desktop rows; the directory and existing full-directory dialog contain all ten. Portraits are larger, city badges prominent, levels/languages clear, introductions concise, hourly rates visible and actions aligned. All supplied approved skills render directly in the server HTML without an eight-skill cap, details disclosure or Show More control.

**Each real engineer now has ten approved technical skills.** The owner confirmed: "All listed additions are verified and approved." This explicit confirmation covers all seventy additions and their bilingual publication. Public and private source records agree. The consolidated table distinguishes the original three skills from the seven newly approved additions, supplies English/Korean terminology and records owner attestation as evidence. No independent work orders or certification verification were supplied; no certifications, experience duration, ratings or additional capabilities were invented. All non-skill public engineer fields are unchanged from the deployed commit. All ten badges are visible on cards and all twenty bilingual profiles.

Presentation references informed visible identity/specialization, location, language, skills, price and action hierarchy: [Upwork network engineers](https://www.upwork.com/hire/network-engineers/), [Field Nation technician profiles](https://fieldnation.com/getting-started-technicians), [Toptal network programmers](https://www.toptal.com/developers/network-programmer). Their ratings, credentials and marketing claims were not imported. Coverage interaction was reviewed against [Field Nation's coverage reference](https://fieldnation.com/direct-onsite-coverage).

## Emergency support and footer

Emergency support now uses warm ivory #FFF7ED, dark heading #172333, a static red indicator, prominent red telephone contact, green #12804A WhatsApp button and a subtle rounded border. The dark #152330 footer remains visually separate with clear spacing. Telephone +82 10-6492-0015, WhatsApp, email and both localized booking/quotation links pass. The qualification remains explicit: requests are accepted 24/7; engineer availability, dispatch and response times require confirmation.

## Final measured mobile performance

Three cold-cache trials per target/language, alternating production and local order, using Chrome 159 and Lighthouse 13.9.1 defaults: 4x CPU slowdown, 150ms RTT, 1638.4Kbps and 412x823 mobile emulation. Other automated browser tests/builds were stopped during measurement. No audit detection, resource interception, content hiding, throttle adjustment or unfavorable-sample removal was used. Production HTTPS/CDN and local loopback HTTP differ in hosting/transport; these lab results are not field Core Web Vitals or a guarantee of production scores.

| Target / language | Performance median | FCP s | LCP s | Speed Index s | TBT ms | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Current production EN | 73 | 1.59 | 2.23 | 4.01 | 934 | 0.000 |
| Current production KO | 67 | 2.54 | 2.60 | 4.51 | 1329 | 0.000 |
| Local candidate EN | 77 | 1.38 | 2.22 | 2.26 | 901 | 0.000 |
| Local candidate KO | 74 | 1.82 | 2.36 | 2.62 | 1031 | 0.000 |

Local trial scores: EN trial 1: 77; KO trial 1: 77; EN trial 2: 76; KO trial 2: 74; EN trial 3: 78; KO trial 3: 73. All final local Lighthouse accessibility scores are 100. Final local CLS values range from 0.0000 to 0.0011. Initial map requests are zero in every final local trial. Main-thread layout/hydration remains the mobile bottleneck; inspect TBT and the complete raw reports rather than interpreting the score alone. The 85-90 target is not claimed as achieved. The earlier accepted 78/80 local scores describe a separate review batch and are not substituted for these measurements.

A font regression was detected before final review: regenerating the Korean subset with a stale source list omitted 핵 (U+D575) from the extracted service catalog, triggering approximately 2 MB of full-font fallback. The input list now includes the extracted catalog and current public text modules. The corrected common subset is 132,832 bytes; the homepage glyph audit finds no missing characters and the full fallback is absent from final requests. The full rare-character font remains available for future content. [Initial pre-fix twelve-report batch](verification/targeted-design-review/performance/summary.json) and [final twelve-report comparison](verification/targeted-design-review/performance-approved-skills/summary.json) are both retained. The intermediate post-font-fix comparison remains in performance-final/. The newest comparison was rerun after the seventy owner-approved skill additions, retaining every trial. Results were not cherry-picked. The existing local streaming correction also remains included: header, hero and service content render in initial HTML, including with JavaScript disabled.

## Verification

| Check | Result |
| --- | --- |
| Production build / TypeScript / lint | Passed; 202 generated pages; final source checked |
| Viewport/language cases | 12 passed, including 360/390/430/768/1024/1440px; no horizontal overflow |
| Card captures and profiles | 40 card captures; all ten engineers in both languages and desktop/mobile; 20 profile checks passed |
| City/profile associations | 24 exact published-data matches; real canvas marker selection and independent language switching passed |
| Accessibility | 16 page/viewport axe scans plus 4 expanded-popup scans: zero findings |
| Map fallback | Provider unavailable simulation, region selection and mobile menu/Escape passed |
| Booking / quotation / calculator | Two bilingual arithmetic cases and four selected-engineer cases passed; no submissions or emails |
| Approved rates and publication guards | 12 pricing combinations and engineer/shared-view safeguards passed |
| SEO / canonical / hreflang / schema | All 106 bilingual static routes passed; direct RSS and protected editorial access passed |
| Skill rendering capacity | Ten badges in both languages using a test-only fixture; no hidden disclosure |
| Actual approved skills per engineer | **Complete: ten distinct skills each, owner verified and approved; all twenty profiles checked** |

Preserved: all 230 keyword mappings, existing routes, canonical/hreflang/sitemap/robots and structured-data code, approved photographs and facts, rates, Supabase schemas/configuration, and bilingual scheduling/publication logic. Protected SEO and operational sources are unchanged from 1c09d48. The public engineer source changes only the explicitly owner-approved skills; names, photographs, city, language, level and rate fields are unchanged. Environment files were not edited; no database writes or Netlify setting changes were issued in this task. CSP adds only the required map resource origin and worker permission; existing security directives remain. No purchase, Git push or deployment occurred.

Evidence: [visual/map/profile results](verification/targeted-design-review/after/results.json), [SEO checks](verification/targeted-design-review/seo-local.json), [preservation](verification/targeted-design-review/preservation.json), [accessibility](verification/targeted-design-review/accessibility/accessibility.json), [final SSR/popup checks](verification/targeted-design-review/final-ssr-popup-a11y.json), [forms](verification/targeted-design-review/forms/results.json), [ten-badge fixture](verification/targeted-design-review/skill-capacity.json).

The candidate remains local pending final visual approval. Skill verification and publication approval are complete; no push or deployment is authorized by that skill confirmation alone.
