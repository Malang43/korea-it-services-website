# Compact homepage production verification

12 December 2026 (Asia/Karachi).

## Deployment

- Production commit: `4f34ba3f3ab30a6c90896cc38f581f552b260697`.
- One consolidated commit (26 approved files) and one push to main. The existing Netlify Git integration deployed it. No separate deploy command, second push or redeploy was issued.
- Live deployment confirmed by HTTP 200 and the exact build-commit metadata at 04:09:22 Asia/Karachi on 12 December 2026. All 80 bilingual routes subsequently returned this release hash.
- English: https://onsiteitdesk.com/ ; Korean: https://onsiteitdesk.com/ko/ .
- The Git remote main matches this hash. Netlify dashboard/build-log access was unavailable; deployment success is established from the served release and live functional checks, not a dashboard status or deploy ID.

## Credit authorization

The owner manually verified the official dashboard: Free plan, 300 monthly credits, 214 consumed, 86 available, billing period November 30–December 29, 2026. The owner reported an expected 15-credit deployment cost and approximately 71 remaining before other usage. Actual post-deployment billing usage was not independently accessible. No credits were purchased, no plan was upgraded, and DNS and production secrets were unchanged.

## Verification results

| Area | Result |
|---|---|
| Build / lint / TypeScript | Production build passed (165 generated pages/assets), ESLint zero warnings, TypeScript passed. |
| Dependency security | Production dependency audit reported zero vulnerabilities. |
| Approved prices | L1 USD 39/hour, L2 USD 59/hour, L3 USD 79/hour. Applicable travel capped at USD 79 per site visit, never automatically added as a flat fee or multiplied by engineer count. |
| Pricing consistency | Local server/email arithmetic tests passed for 12 level/language/request combinations. Live English/Korean booking, quotation, pricing calculators and estimate downloads passed all three levels and quantity multiplication. Actual travel, unknown charges and all final requests require manual confirmation. |
| Booking and quotation | Live bilingual Previous/Next, Back/Forward, field validation, international phone and data retention passed across 24 contact layouts. Success, partial acknowledgement, provider failure and GET/POST rate-limit UI paths passed with intercepted API responses. |
| Email | Both customer and business templates use server-recomputed shared pricing in both languages. Dual delivery, escaping, retries and partial failure were tested with mocked providers. Live GET delivery configuration is enabled. No real enquiry or email was sent, so inbox arrival is not newly verified. |
| Security | Contact validation/consent/origin/body-size/honeypot/idempotency guards and 20 additional security checks passed. Six live security headers exactly match the pre-release baseline. Zero page runtime errors or CSP violations on eight bilingual homepage/pricing/request routes. |
| Telephone | Local library coverage: 245 countries, 12 valid and six invalid cases. Live bilingual contact data and normalized phone retention passed. Existing WhatsApp behavior retained. |
| Layout and images | 18 fresh live layout captures across nine sizes per language: no horizontal overflow or broken images; six new service images and six professional icons. No obsolete homepage gallery/world map. At 1366x768, English main content ends at 764px and Korean at 750px. At 1366x680, natural vertical scrolling is retained. |
| Actions and panels | Prominent Book an Engineer/Get a Quotation, role/rate and six service drawers, all hover states, keyboard focus wrapping, Escape/focus return, map region selection and mobile menu verified. No individual engineer names, fake ratings or availability claims introduced. |
| Accessibility | Zero axe WCAG 2.0/2.1 A/AA violations in live bilingual homepage/open-dialog desktop/mobile samples. Reduced motion and 200% zoom-equivalent no-overflow checks passed. This automated sample is not a comprehensive manual accessibility certification. |
| SEO and indexing | All 80 live route canonicals, English/Korean/x-default links, structured data, single h1 and expected page indexing passed. No sitewide noindex header. HTTP/www redirect to canonical HTTPS. Local metadata comparisons match the previous build. |
| Sitemap/crawlers/verification | Exact same 76 sitemap URLs; robots.txt and Naver verification file match the pre-release live baseline. Every sitemap URL is covered by a successful live route check. |
| Unrelated changes | SHA-256 comparison confirms all 18 unrelated local files remained byte-for-byte unchanged. They were excluded from the release commit. |

## Live performance

Lighthouse medians from three runs per language/device on the actual hosted site, after functional browsers finished. No scripts were blocked or hosting elements removed. Raw reports include settings, timestamps and traces. Synthetic measurements vary with machine load and network conditions; these are not field Core Web Vitals.

| Language | Profile | Score | LCP | TBT | CLS | Transfer |
|---|---|---:|---:|---:|---:|---:|
| English | Desktop | 84 | 0.82s | 305ms | 0.001 | 249KB |
| English | Mobile | 68 | 1.42s | 3458ms | 0.004 | 377KB |
| Korean | Desktop | 84 | 0.66s | 320ms | 0.001 | 462KB |
| Korean | Mobile | 68 | 1.82s | 3319ms | 0.004 | 501KB |

Other Lighthouse category medians:

| Language/profile | Accessibility | Best practices | SEO |
|---|---:|---:|---:|
| English / desktop | 100 | 100 | 100 |
| English / mobile | 97 | 100 | 100 |
| Korean / desktop | 100 | 100 | 92 |
| Korean / mobile | 97 | 100 | 92 |

Local production comparison remains English desktop 99/mobile 70 and Korean desktop 97/mobile 71. Korean mobile local transfer fell from about 2.57MB to 0.51MB after font subsetting. Live and local scores must not be treated as interchangeable.

## Remaining limitations

- Mobile main-thread blocking remains; the deployment is not characterized as fully performance-optimized. Live timings include Netlify's hosting injection. In the first English mobile sample, Lighthouse attributed about 2.53s of main-thread work to the Netlify HUD URL and about 0.97s to the principal application chunk; neither is the sole cause of the result.
- Lighthouse found additional accessibility issues beyond the separate axe sample: the brand link accessible name omits the visible tagline in some samples, and two mobile service-description links have only 18px-high touch targets with insufficient spacing. Mobile Lighthouse accessibility median is 97. These remain unresolved in this one-deployment release.
- Korean Lighthouse SEO is 92 because its services link uses generic text (전체 보기, meaning View all). Canonicals, crawlability, sitemap and structured data pass independently. The generic text remains unchanged after deployment.
- The pre-existing Netlify Free-plan badge remains fixed in the lower right and overlaps portions of contact/service content in some captures. Main header/hero booking and quotation actions remain accessible. Hosting configuration and plan were not changed.
- No real customer submission was generated and no test email was sent. Provider acceptance and inbox arrival in production were not newly exercised.
- The precise post-deployment credit balance, Netlify dashboard status and deploy ID cannot be verified without authenticated account access.

## Evidence

- Live visual gallery: http://localhost:3100/release/ (`verification/compact-homepage/release/index.html`), containing 119 hover/expanded-panel screenshots, plus 18 layout captures and phone/form/calculator evidence.
- Machine-readable live checks: `verification/compact-homepage/release/{deployment-observed,http-verification,layout-results,pricing-ui,accessibility-interactions,navigation-results,browser-errors,unrelated-preserved}.json`.
- Live Lighthouse reports/traces and summary: `verification/compact-homepage/release/performance/`.
- Local pricing/security/email details: `compact-homepage-regression-report.md` and `compact-homepage-pricing-approval.md`.

This post-deployment report and verification artifacts are local evidence. No additional commit/push/deployment was made to publish the report.
