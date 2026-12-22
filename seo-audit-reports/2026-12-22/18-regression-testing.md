# Regression and verification record

Audit: 22 December 2026. Public HTTP/search observations are evidence, not Google ranking or index-inclusion proof. Search location and underlying engine are undisclosed; query language is explicit. Verified findings, hypotheses, unavailable data, implemented work and outstanding work are separated below. Production accounts, data and configuration were not modified.

## Completed evidence / scope

The baseline production crawl covers 116 URLs; local before screenshots cover six changed pages at 390/768/1440 widths (18 views), all with one H1 and no horizontal overflow or page errors. Build/lint/type-check, HTTP/schema/links/profile checks and after browser results are recorded in evidence and the completion addendum. Existing price/request suites test arithmetic, guards and mocked delivery without real email.

## Preserved functionality

Design classes, map code/data, engineer records, approved rates, booking handlers, calculator arithmetic, contact delivery logic, bilingual Supabase provider, scheduling code, Netlify configuration, domain/DNS and mail settings were not edited. This source preservation is separate from functional test evidence. Browser API writes are blocked; real bookings, email delivery and production mutations were not exercised.

## Historical checks / limitations

The older editorial-store test assumes eight seed records and fails against the current 30-record fixture; it is a stale fixture expectation, not proof of a new runtime regression. Server-only test modules require Node’s react-server condition, while React DOM rendering checks use the ordinary condition. Lighthouse’s referenced optional package was not installed at the expected tooling path; do not report Lighthouse scores as measured. Browser timing is unthrottled single-observation laboratory evidence, not field CWV or INP.

## Outstanding

Review screenshots, complete final after-run results, and manually verify real provider delivery only through an approved test environment. Check public production gates and published blog/feed after the approved deployment. No zero-regression performance guarantee is inferred from one local run.

## Final verification results

- Production build, lint and type-check completed; see final-build.log, final-lint.log and final-typecheck.log in evidence.
- All 106 static language pages pass raw-HTML title/description uniqueness, H1, canonical, reciprocal alternates, JSON-LD consistency and indexing-gate checks. 0 broken internal HTML targets across 108 discovered paths.
- All 20 profile URLs plus two directories pass the existing engineer SEO suite, including portrait delivery, booking identity and unknown-profile 404.
- 18 changed-page viewport checks plus 36 additional service viewport captures pass; zero page errors or overflow assertions. 12 axe scans report 0 violations after ensuring offscreen content is rendered for contrast sampling. Initial intermittent ticker warnings are retained in browser-after-initial-results.json; scrolling/rendering the ticker produced no violations. A narrow-screen fade was removed for readable edge labels.
- Current simplified booking, ten engineer options, rate update, EN/KO switching, mobile navigation, calculator $236 case and quotation rendering pass. Zero API writes or real email sends.
- Six selected pricing/request/calendar/CMS-protection/sitemap suites pass. Mini-CV/service rendering also passed earlier; its generated historical reports were restored to avoid unrelated edits.
- Two older checks are unsuitable for the current fixture/UI: editorial-store assumes eight records; final-calculator-forms assumes a retired booking wizard. They are documented, not reported as passing.
- Lighthouse was unavailable at the optional tooling path. Browser timing comparisons are saved in lab-before-after.json and cannot demonstrate field performance improvement. Preview intentionally remains noindex and email delivery disabled. Production RSS GETs returned 200 with five items in each language; directory profiles returned 403 challenges.

The map, DNS, Zoho Mail, production environment, approved rates, engineer facts and Supabase data/schedule were not changed. Actual production delivery and post-deployment behavior require approved release verification.
