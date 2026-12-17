# Redesign release verification ? 10 December 2026

Release completed: one consolidated commit and push, with the exact commit verified on Netlify production. Functional, security, SEO and sampled accessibility checks pass; live performance remains an explicit limitation.

## Git review

Local main, cached origin/main and an independent git ls-remote all initially matched 1c784b24d0bb7304d6e8c6baac7befc2c1f2e0a0. The premium redesign was uncommitted and had not been pushed. Existing unrelated report and performance-script edits are preserved and excluded from the release.

## Requirements

Implemented: shared navy header with larger existing brand mark, one booking CTA, bilingual navigation and responsive dropdown; larger shared typography across all 80 content pages; full-background hover/focus/active states and reduced-motion support; premium approved hero and service cards; one sourced interactive Korea map; working search, service and quotation routes; retained technical content, gallery and FAQs; four-stage Previous/Next booking and quotation with validation, retained values, history navigation, review editing and duplicate-submit guard; searchable international phone selector, E.164 normalization, 245 supported countries/territories and consent-gated WhatsApp; bilingual pending-confirmation email templates with existing Resend delivery protections.

The named reference PNG and CV were not provided. Their exact visual/content comparison cannot be verified. Existing approved equipment photos and documented capabilities were retained, with no fictional engineer profiles or business claims. Larger mobile text makes the homepage taller; compactness is not claimed at every viewport.

## Regression evidence

- Production build: pass, 165 generated artifacts including all 80 content pages.
- Lint and explicit TypeScript: pass.
- Browser crawl: all 80 pages pass, no sampled overflow; disabled delivery state remains safe.
- Typography/layout audit: 480 page/viewport cases, zero detected overflow, clipping, header overlap or duplicate header CTAs. 240 affected layouts rechecked after mobile grid adjustment; unchanged wider layouts retained from the full audit.
- Axe WCAG 2.2: English/Korean homepages at 360, 390, 412, 768 and 1440px, zero reported violations. Additional menu, service, pricing and phone-selector states also pass sampled A/AA checks.
- Hover tests: button, navigation and service-card backgrounds change with stable dimensions; reduced motion and Escape navigation pass.
- Request/pricing regressions: validation, bounds, escaping, consent, origin, size, honeypot, activation guards, stable retries, both email messages, full/partial provider failures and pricing arithmetic pass using mocks.
- 20 additional security checks pass. npm audit reports zero vulnerabilities.
- Phone cases: 12 valid international examples and 6 invalid cases pass.
- Bilingual booking/quotation navigation, browser Back/Forward, invalid-stage blocking, retained data, 24 contact layouts and map keyboard selection pass.
- Mobile submission success/partial/failure and empty-body POST/GET 429 handling pass with intercepted email requests.
- All 76 sitemap URLs match the pre-release production set. robots.txt and Naver file match. Canonical, en/ko/x-default hreflang, JSON-LD, single h1 and HTTP responses pass across 80 pages.
- Sitemap, robots, indexing, schema, metadata, API route, contact-server, Netlify rate limiting and security header configuration remain unchanged.

## Performance investigation

The previous homepage mobile Lighthouse score was 65 (LCP 1.84s, TBT 4.11s, CLS 0); desktop was 97. The audit attributed 5.79s of simulated work to style/layout and 1.51s to script evaluation; the raw trace contained a 1.07s initial layout task. CSS experiments were variable. No visual content, type sizes or accessibility protections were removed to improve a score. Mobile equivalent single-column tracks now use minmax(0,1fr), and phone-country localization/sorting is memoized per language instead of repeated on every keystroke. Existing responsive WebP, local fonts, route splitting and lazy lightbox remain.

Final Lighthouse and release observations will be appended locally after the final checks. Scores are laboratory samples on this Windows host, not field Core Web Vitals.

## Limits

No real customer submissions or real emails are sent during verification. Mocked provider tests verify delivery behavior and failure handling, not arrival in actual inboxes. Automated accessibility tests do not replace a full manual assistive-technology audit. Netlify dashboard/build-log access is unavailable; live build-commit metadata will establish the served release. No DNS, environment, provider, plan or credit changes are made.

Evidence: ignored verification/premium-redesign/ and verification/premium-redesign/additional/. Local before/after galleries: verification/premium-redesign/review.html and verification/premium-redesign/additional/review.html. Companion implementation reports remain in the repository root.

## Final local confirmation

The corrected final browser harness passed 30 responsive cases, retained all booking/WhatsApp/consent data, sent one mocked POST on a double final click, reported zero browser errors and zero sampled Axe violations. Its initial failure was only an invalid output path after executing assertions; the corrected rerun passed.

| Local route | Mobile | Desktop | Mobile LCP | Mobile TBT | Mobile CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Homepage | 67 | 94 | 1.82s | 3.24s | 0 |
| Booking | 72 | 99 | 1.10s | 1.94s | 0.00092 |

Accessibility, best practices and SEO scored 100 on all four Lighthouse samples. The homepage mobile change from 65 to 67 is modest and subject to host/scheduling variation; performance remains a limitation, not a failed functionality check. Raw reports: verification/premium-redesign/additional/performance-release/. No visual or accessibility tradeoffs were accepted.

## Consolidated release

One commit created and one push completed: 08e900da8c8e8cb3b15ee0a5d35ba439f84e3c0e (Redesign bilingual site and improve booking experience), direct child of 1c784b24d0bb7304d6e8c6baac7befc2c1f2e0a0. Independent remote lookup confirms main points to the release. All 23 selected release files match HEAD. Existing unrelated local reports and performance-script changes remain uncommitted and preserved. No additional production trigger, credit purchase, subscription or plan change was made.

GitHub: https://github.com/Malang43/korea-it-services-website/commit/08e900da8c8e8cb3b15ee0a5d35ba439f84e3c0e

## Production verification

Netlify served the exact release commit at 2026-12-10 13:59:40 UTC (18:59:40 Asia/Karachi), HTTP 200, with Netlify response headers. Live HTTP verification passes for all 80 content pages and confirms the release hash throughout. All 76 sitemap URLs and robots.txt are preserved, Naver verification is reachable, six security headers match the pre-release response, the delivery endpoint remains enabled and HTTP/WWW redirects resolve to the canonical HTTPS origin. Existing contact/privacy noindex rules are intentionally retained; the other 76 content routes remain indexable.

Live canonical, en/ko/x-default hreflang, JSON-LD, single h1 and HTTP checks pass on all 80 pages. Live browser verification passes 30 responsive cases with no overflow, zero browser errors and zero sampled Axe violations. Booking values, schedule, consent, country/WhatsApp edits, Previous/Next and review edits are retained; a double final click produces exactly one intercepted submission. Initial live test timing issues were resolved by waiting for page hydration before filling server-rendered inputs; no production code change or deployment was needed.

The additional live navigation checks pass for English/Korean booking and quotation, browser Back/Forward, required/invalid stage blocking, 24 contact layouts, keyboard map selection and mobile Coverage navigation, with zero submission POSTs. Approved hero/gallery images decode successfully and local fonts load on desktop, mobile and Korean mobile; live viewport screenshots were captured and visually reviewed. Hosting-supplied Netlify branding is unchanged.

## Live performance investigation

The first unmodified production Lighthouse samples were lower than local: homepage 48 mobile / 66 desktop, booking 66 mobile / 62 desktop. Accessibility, best practices and SEO remained 100 in all four. Homepage mobile LCP was 3.95s, TBT 10.01s and CLS 0.00368. This is an unresolved performance limitation, not a claimed performance success.

The live trace attributes approximately 4.75s total CPU work (mostly layout work associated with its execution) to the hosting-injected /.netlify/scripts/hud?variant=public resource. The unmodified site requested it twice in a diagnostic browser load, with no console errors. The pre-release production HTML already referenced this hosting resource, so it was not introduced by the redesign. The live host benchmark index was approximately 795–815 versus 1103.5 for the final local mobile sample; comparisons are also affected by host/network conditions. No hosting configuration or production code was changed. A browser-only blocked-resource comparison and warm unmodified runs are recorded separately below; blocked-resource measurements are not production scores.

## Final performance results

Each cell is performance score **mobile / desktop**. These are laboratory samples, not field Core Web Vitals.

| Measurement | Homepage | Booking |
| --- | ---: | ---: |
| Final local production build | 67 / 94 | 72 / 99 |
| First unmodified production run | 48 / 66 | 66 / 62 |
| Second unmodified production run | 63 / 69 | 64 / 69 |

All eight unmodified live runs scored 100 for accessibility, best practices and SEO. The second live homepage mobile sample measured LCP 1.58s, TBT 6.05s and near-zero CLS. Live performance remains weak. The safe local changes did not establish a production score improvement over the earlier local 65 result.

The browser-only blocked-HUD diagnostic scored homepage 56 mobile / 88 desktop, with mobile TBT 4.78s versus the first unmodified 10.01s. This supports a substantial hosting-script contribution, while page layout and network costs also remain. The diagnostic is not a production result and did not change hosting, code or configuration. Host benchmark/network variation prevents attributing all score differences to a single resource or the small code optimizations.

No further commit, push or deployment was made to chase scores. No plan upgrade or credit purchase occurred. Final post-release evidence is retained locally so this remains one consolidated GitHub commit and one authorized production release.

## Final verification status

PASS: 20 legacy redirects and both English/Korean homepage social images on production. Independent final remote lookup still matches 08e900da8c8e8cb3b15ee0a5d35ba439f84e3c0e. Release source files remain clean against HEAD; the broader working tree intentionally contains the pre-existing unrelated edits and this local post-deployment report.

The initial live HTTP harness incorrectly assumed all 80 pages should be indexable; it was corrected to the existing policy that excludes contact/privacy in both languages. All 76 intended sitemap pages remain indexable. This was a verification-script correction, not a production change.

The written redesign requirements and testable preservation requirements are implemented and verified within the limits above. Exact reference/CV comparison and actual inbox delivery cannot be claimed. Performance investigation and safe optimizations are complete for this authorized release, but high live mobile blocking remains unresolved. No further production deployment was triggered.

Final evidence: verification/premium-redesign/live/http-verification.json; seo-routes.json; browser-results.json; navigation.json; assets.json; redirects-social.json; hosting-diagnostic.json; performance-summary.json; and raw Lighthouse JSON/traces under performance/, performance-warm/ and performance-without-hud-diagnostic/. Live viewport screenshots are viewport-desktop.png, viewport-mobile.png and viewport-korean-mobile.png. This report is local and outside public assets.
