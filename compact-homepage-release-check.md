# Compact homepage production release check

12 December 2026. The owner approved one production deployment after personally checking the official Netlify billing dashboard.

## Release status

Credit prerequisite resolved by the owner: Free plan, 300 monthly credits, 214 consumed and 86 available for November 30–December 29, 2026. The owner reports an expected deployment cost of 15 credits, leaving approximately 71 before other usage. The owner verified this balance manually; it has not been independently checked through account API access. One push to main will use the existing Netlify Git integration; no separate deploy command will be issued. No credits will be purchased, and DNS, hosting plan and production secrets remain unchanged.

The last read-only production check returned HTTP 200, no X-Robots-Tag noindex header, and build commit `08e900da8c8e8cb3b15ee0a5d35ba439f84e3c0e`. This is the existing release, not the compact redesign. No new production performance or post-deployment functional results are claimed.

## Final local verification

- Production build passed: 165 generated pages/assets. ESLint passed with zero warnings; TypeScript passed.
- Production dependency audit: zero vulnerabilities reported.
- Approved pricing tests passed for L1 USD 39/hour, L2 USD 59/hour and L3 USD 79/hour across both languages and request types. Applicable travel is capped at USD 79 per site visit and never inserted as an automatic flat fee. Unknown charges and final requests remain subject to manual confirmation.
- Shared pricing arithmetic, bilingual customer/business email rendering, server recomputation, legacy categories, request bounds, consent, origin/body/honeypot guards, idempotency and mocked provider failures passed. No real email was sent.
- Twenty additional contact-security checks passed. Telephone validation covers 245 countries, 12 valid cases and six invalid cases.
- All 80 route metadata/canonical/hreflang comparisons match the baseline. Sitemap, robots, indexing, metadata sources and the Naver verification file have no changes. The existing 76 sitemap URLs are retained.
- Fresh bilingual layout screenshots passed at nine desktop/tablet/mobile sizes per language. Six new service images and six professional icons load; no obsolete world map/gallery, broken images or horizontal overflow. At 1366x768 the main contact strip ends at 764px English and 750px Korean. Both booking and quotation actions remain prominent.
- Bilingual booking and quotation UI rate/quantity calculations passed, including all three levels. Both pricing calculators and downloaded estimates passed; travel-cap handling does not invent an actual travel fee.

See `compact-homepage-regression-report.md` for keyboard, dialog, hover, navigation, accessibility and mocked submission coverage, and `verification/compact-homepage/final-review/` for screenshots, raw browser evidence and synthetic email previews. Local visual gallery: http://localhost:3100/final-review/ . Production-build preview: http://localhost:3001/ and http://localhost:3001/ko/ .

## Performance and limits

Final local production Lighthouse medians, three runs per language/device: English desktop 99 (LCP 0.68s, TBT 47ms), mobile 70 (LCP 1.76s, TBT 2329ms); Korean desktop 97 (LCP 0.65s, TBT 117ms), mobile 71 (LCP 1.93s, TBT 2015ms). Korean mobile transfer fell from about 2.57MB to 0.51MB. Mobile main-thread blocking remains a limitation. These are local measurements, not newly deployed production measurements; Netlify-injected scripts may change live results.

Unrelated local report and performance-tool changes remain untouched and must be excluded from the consolidated release commit. The final release commit, deployment observation, live bilingual regression and performance results will be recorded in a separate local production verification report after the single push.
