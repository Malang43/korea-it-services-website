# Security regression test report

Date: 9 December 2026. Dependency patch: cross-spawn 7.1.2 and minimatch 11.0.12. No production submissions or real email sends were made.

| Check | Result and scope |
| --- | --- |
| npm.cmd run lint | Passed, max warnings 0 |
| npx.cmd tsc --noEmit | Passed |
| npm.cmd run build | Passed; Next 16.4.6 generated 165 static entries, including 80 bilingual content pages |
| scripts/verify-requests.mjs | Passed: validation, limits, consent, no-profile fallback, escaping, origin, size, honeypot, preview/activation guards, dual emails, stable retries, provider timeout/full/partial failures; mocked transport |
| scripts/verify-pricing.mjs | Passed: arithmetic fixtures, bounds, unapproved rates, manual/unknown charges, 76-route inventory, publication flags and production-origin gates |
| Additional contact-security harness | 20 checks passed: malformed/null/array JSON, streamed/declared body bounds, token minimum age/signature/expiry, missing/wrong Origin, content type, honeypot, CRLF email injection, invalid timezone/request ID/engineer, stale timestamp, consent, fixed recipients/Reply-To, ignored attacker routing fields and HTML escaping |
| Netlify limiter local check | Exact five-request/180-second IP+domain rule and forwarding handler passed; no claim of real distributed enforcement from local mocks |
| scripts/audit-layout.cjs | Passed: 80 routes, 64 layouts across eight widths, one H1 per page; menu, map, gallery/close and booking prefill interactions; zero page errors |
| scripts/verify-ui-submit.cjs | Passed mobile booking/quotation success, partial acknowledgement, provider failure and empty-body POST/GET 429 handling; intercepted API |
| scripts/verify-accessibility.cjs | Five sampled routes; zero axe WCAG A/AA/2.1 AA violations in those checks |
| scripts/verify-browser.cjs | Passed 80 routes and 28 layouts; review-stage submission disabled when local delivery is unavailable |
| Production-CSP artifact browser | 14 route/viewport checks, zero console errors, zero CSP violations and zero horizontal overflow; actual baseline CSP attached to local artifacts |
| Build metadata audit | All 80 pages have expected canonical and en/ko/x-default alternates; 76 indexable pages and four intentionally noindex contact/privacy entries; sitemap has 76 unique URLs and robots advertises it |
| Gitleaks | Zero pattern matches in recorded scans; no values disclosed |
| Public image metadata / source maps | No EXIF tags found in inspected public rasters; no browser .map files or suspicious secret/backup files under public |
| Final live smoke check | Four mobile browser routes on deployed 1c784b2 passed; zero console/page errors, CSP violations or horizontal overflow; submissions blocked by test harness |

The build used process-local, non-secret production indexing flags and the approved site origin to exercise release behavior. Netlify environment settings were not changed, and no working email secret was supplied to the build/tests. The local build uses a review commit marker, not a claimed deployed hash.

The execution tool's approval policy rejected starting a local Next HTTP server. Browser tests therefore used the repository's existing static-build interception harness; the older verify-browser harness was instrumented in memory to use that same harness without changing its tracked file. Full-page hydration, local JS/assets and user interactions were exercised, but a local server response path was not. API logic was tested directly with Request/Response and mocked transport. A separate browser harness served artifacts with the actual production CSP attached.

The first custom metadata check incorrectly treated hrefLang attribute spelling as case-sensitive. Its parser was corrected to normalize attribute names, then all 80 pages passed; no application fix was needed. An initial redundant Gitleaks directory invocation was stopped after the successful history scan and replaced by explicit per-folder scans, each exiting 0. These execution adjustments are not hidden application findings.

Historical audit scripts expecting universal noindex/empty sitemap are obsolete after the approved indexing launch and were not used as release acceptance criteria. Asset generators, font-subsetting utilities and Lighthouse performance audits are not functional/security tests and were not rerun. Existing build-audit results from the previous performance work were not represented as new measurements. No exhaustive visual screenshot review or real provider deliverability test is claimed.

Detailed evidence: `verification/security-2026-12-09/contact-security-results.json`, `build-seo.json`, `browser-security.json`, `layout/browser-audit.json`, plus existing `verification/onsite-browser-results.json` and `onsite-accessibility.json`. Final lightweight live checks are documented in `security-production-verification.md`.
