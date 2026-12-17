# Enterprise platform functional regression

Local production-mode preview, 12 December 2026. No real submissions, commit, push or deployment.

| Check | Result | Evidence |
|---|---|---|
| Production build | Pass: Next 16.4.6; 173 generated artifacts | Build output; includes TypeScript |
| ESLint / TypeScript | Pass (final rerun recorded in session) | npm run lint / npm run typecheck |
| Shared pricing | Pass: 39/59/79; quantity ? duration; applicable travel cap79 | verify-approved-pricing.mjs; verify-pricing.mjs |
| Bilingual email pricing | Pass: 12 booking/quotation level-language combinations | verify-approved-pricing.mjs |
| Existing request/mail protections | Pass: bounds, consent, escaping, activation, origin, retries and provider failures | verify-requests.mjs |
| Additional contact security | Pass:20 checks; edge configuration preserved | verification/security-2026-12-09/contact-security-results.json |
| International telephone | Pass:245 countries,12 valid national/E.164 cases,6 invalid cases | existing phone-tests.mjs; browser form journeys |
| New enquiry delivery | Pass:6 type/language combinations,24 mocked provider messages | enterprise-platform/unit-results.json |
| New enquiry browser paths | Pass:6 review/edit/phone/double-click/success journeys | enterprise-platform/browser-results.json |
| New enquiry failure paths | Pass:18 partial/failure/rate journeys | enterprise-platform/enquiry-failures.json |
| Existing booking/quotation submission | Pass:success,partial,failure,GET/POST429 | scripts/verify-ui-submit.cjs; intercepted only |
| Booking/quotation navigation | Pass:both languages;Back/Forward,validation,retention,24 contact layouts | enterprise-platform/navigation-results.json |
| Calculator/download | Pass:both languages;standard rates,quantity multiplier,travel not auto-added | enterprise-platform/pricing-ui.json |
| Role preselection | Pass:all10 IDs validated backend;both-language browser role/region/level/context | unit-results.json; browser-results.json |
| Verification gates | Pass:synthetic in-memory individual-rate/rating/photo/qualification/count checks | verify-enterprise-platform.mjs |
| Browser accessibility | Pass:zero automated WCAG2/2.1/2.2 A/AA findings across14 sampled entries and both profile dialogs | accessibility-results.json; browser-results.json |
| Keyboard dialogs | Pass:focus containment,Escape,focus return;native modal scrolling | browser-results.json |
| Responsive homepage | Pass:360,390,768,1024,1366,1440,1920 px ? both languages;no horizontal overflow | visual-results.json |
| Services/profiles | Pass:8 images/icons;all8 service and10 role dialogs in both languages and desktop/mobile | gallery and visual-results.json |
| Coverage/support | Pass:all12 region selections;9 guided support links;reduced-motion CSS | visual-results.json |
| SEO | Pass:84 routes;unique titles/descriptions,canonical,hreflang,structured data | seo-results.json |
| Sitemap retention | Pass:live76 URL set retained within new80 eligible URLs | seo-results.json; unchanged sitemap generator |
| Publication safeguards | Pass:local noindex,empty preview sitemap,delivery disabled;robots/indexing/security config unchanged | seo-results.json |
| Existing local changes |19 original files verified byte-identical before requested performance-report appendix | preserved-files.json; original performance report backup |

Automated accessibility is not a substitute for a full human assistive-technology audit. No real staff, ratings or availability claims were created. Review-only fictional rating data and the anonymous CV proposal remain outside public application records.

The local security tests verify application behavior and Netlify edge configuration, not production distributed rate enforcement, live email-inbox arrival or a new external penetration test. Production settings, search verification files, fixed recipient addresses, secrets, DNS and hosting plan are unchanged. No deployment was performed; live production remains on the prior approved compact release.

Performance testing completed separately with12 final Lighthouse runs. This test category does not pass the desired performance target; see the performance report. Final medians EN desktop76/mobile66, KO desktop54/mobile60. Accessibility/Best Practices100 in all final Lighthouse runs.


## Optimization regression — 12 December 2026

The optimized build passes lint, TypeScript and173-artifact production build. Re-runs pass: shared approved pricing and12 bilingual rate combinations; request/email validation and failure/retry guards;20 additional security cases;245-country phone support with12 valid/6 invalid cases; six bilingual new-form success journeys;18 enquiry failure/partial/rate journeys; booking/quotation submit failures, Back/Forward and24 contact layouts; both-language calculator/download; ten role IDs and isolated approved Book This Engineer flow;14 accessibility samples plus both dialogs;14 homepage layout combinations; all8 service and10 role dialogs in both languages at desktop/mobile sizes; native content-visibility anchors, focus, find-in-page and printing; synchronized pause/reduced motion.

All80 generated sitemap URLs return200, and all84 content routes pass metadata/canonical/hreflang/schema regression. The original76 URL set, crawler permissions, verification files, API safeguards and pricing are preserved. LinkedIn is direct; Facebook now links directly to its browser-confirmed canonical business page, with the sharing URL removed.

Current preview: http://localhost:3001/ and http://localhost:3001/ko/ . Updated270-capture gallery: http://localhost:3102/ . Detailed evidence and measurement limits: [optimization report](enterprise-platform-optimization-report.md).

Performance acceptance does not pass: medians EN desktop67/mobile65, KO desktop57/mobile61. Shared-host variation and the raw before/after results are documented. No real email, production deployment, commit or push occurred. Visual approval and current credit verification remain prerequisites for a future deployment.


## Mandatory final corrections — 12 December 2026

Supersedes the earlier visual state: six featured services and eight-card full directory; one Featured IT Engineers section with four initial cards and integrated rates; full ten-role modal directory; old separate pricing/category panels absent. Header Book is retained and hero actions are Partner/Quotation. About/Contact now display explicitly approved registration and Seoul business information with verified social links. M.A. remains private; fictional rating/order examples exist only in the ignored local gallery. Build, lint, TypeScript, pricing/security/phone/forms, 56 corrected-route layouts, 30 accessibility samples/states, exact80 sitemap preservation and 84-route SEO checks pass. No real email, commit, push or deployment.

Current preview http://localhost:3001/ and http://localhost:3001/ko/; focused gallery http://localhost:3103/. See mandatory-final-corrections-report.md for evidence, isolated approved-profile workflow and remaining limits.
