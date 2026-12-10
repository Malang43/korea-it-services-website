# SEO and security regression verification

Date: 10 December 2026 (Asia/Karachi). Local implementation only. No commit, push, deployment, DNS, provider or hosting environment changes.

## Preserved baseline

Read the existing security remediation and production verification reports before editing. Independently observed live production commit `1c784b24d0bb7304d6e8c6baac7befc2c1f2e0a0`. No previously edited reports or performance scripts were reverted.

Read-only comparison with production confirms 76 unique sitemap entries with exactly the same URL set, byte-identical robots.txt and Naver verification file, homepage canonical `https://onsiteitdesk.com/`, and `index, follow` in a locally built production-equivalent configuration. [Machine-readable comparison](verification/premium-redesign/seo-security.json).

Sitemap/robots implementations, metadata and hreflang generation, structured data, indexing gate, Next security headers, API route and contact server delivery/security implementation remain unchanged. Existing service, industry and resource URLs remain. No verification files were removed. No DNS/search registration or credentials were changed.

## Validation

Production build and explicit TypeScript/lint checks pass. For local production builds only, the approved origin and three existing indexing approvals were passed to the build subprocess along with the existing Netlify production context. No .env file or hosting setting was written. The initial unconfigured production-build attempt correctly stopped at the existing approved-origin guard; subsequent configured builds pass.

All 80 bilingual routes return HTTP 200 with expected branding and one h1. Browser checks cover the requested six widths; no overflow or page errors detected in the sampled homepage and forms. API regression checks retain request size bounds, origin checks, challenge activation/preview gates, honeypot, field bounds, consent, HTML escaping, stable retries and provider failure handling. Mocked UI checks verify duplicate-click protection and rate-limit behavior. All POSTs in browser tests were intercepted.

The phone dependency strengthens digit/region validation on client and server. Email WhatsApp links now use maintained metadata validity and existing consent gates. No account system, tracker, map API, payment integration or sensitive localStorage persistence was introduced.

Final npm audit reports zero findings. No claim is made that an npm audit proves absence of every vulnerability. Existing SSL Labs A+ and Observatory B+/80 are preserved reported baselines, not new measurements. Real inbox delivery, DNS records, search-engine account state and field Core Web Vitals were not retested.

Automated accessibility and local Lighthouse evidence are recorded below after final rendering checks. These are laboratory measurements; they do not establish field performance or a complete manual accessibility certification.

## Original redesign laboratory evidence (before the additional typography pass)

Axe WCAG 2 A/AA and WCAG 2.1 AA checks found zero violations on English/Korean homepages, English/Korean booking entry pages, English quotation entry and the booking contact stage. The initial industry-card contrast finding was fixed and the rebuilt pages rechecked. These results are in `verification/premium-redesign/browser-results.json`. All 80 routes also pass canonical, en/ko/x-default hreflang, structured-data JSON and single-h1 checks; see `seo-routes.json`.

One Lighthouse run per route/profile, executed sequentially against local production servers:

| Version | Route | Profile | Performance | LCP ms | TBT ms | CLS |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Before | / | desktop | 87 | 717 | 298 | 0.0006 |
| Before | / | mobile | 69 | 1236 | 3448 | 0.0156 |
| Before | /book-engineer/ | desktop | 98 | 542 | 105 | 0.0057 |
| Before | /book-engineer/ | mobile | 69 | 2322 | 1628 | 0.0006 |
| After | / | desktop | 98 | 784 | 50 | 0.0001 |
| After | / | mobile | 67 | 1847 | 2814 | 0.0146 |
| After | /book-engineer/ | desktop | 99 | 575 | 86 | 0.004 |
| After | /book-engineer/ | mobile | 72 | 939 | 2111 | 0 |

All four final Lighthouse runs report accessibility, best practices and SEO scores of 100. Homepage desktop performance improves from 87 to 98; booking desktop from 98 to 99. Mobile results are mixed: homepage 69 to 67, booking 69 to 72. Mobile homepage total blocking time improves, while LCP increases from 1.24s to 1.85s; neither this small single-run score difference nor local metrics establish field regression/improvement. No blanket mobile performance improvement is claimed. Baseline uses webpack and the redesign Turbopack because the isolated dependency junction is incompatible with the baseline Turbopack root. Host/browser variability and differing bundlers limit direct comparisons. Early measurements taken during builds are retained separately in `performance/` and are not the final comparison.

Raw final reports: `verification/premium-redesign/performance-final/`. Baseline: `performance-baseline/`. Phone metadata adds a real validation cost to form routes; existing lazy client boundaries are retained. Mobile main-thread performance remains a follow-up concern for owner review, rather than an invented passing result.

Initial HTML script tags total approximately 186.5 KB gzip at baseline and 188.9 KB gzip after redesign (about 2.4 KB difference); this excludes dynamically loaded chunks and is not the complete form-route transfer budget. Different build bundlers also limit this comparison. Raw accounting is in `verification/premium-redesign/script-transfer.json`.

## Current typography/header laboratory performance

Fresh Lighthouse confirmation runs on the final production build, after the other browser checks finished:

| Route | Profile | Performance | LCP ms | TBT ms | CLS |
| --- | --- | ---: | ---: | ---: | ---: |
| / | desktop | 97 | 757 | 115 | 0.0001 |
| / | mobile | 68 | 1824 | 4530 | 0 |
| /book-engineer/ | desktop | 99 | 591 | 83 | 0.0036 |
| /book-engineer/ | mobile | 73 | 1110 | 1618 | 0 |

The first confirmation mobile homepage run scored 97 for accessibility because offscreen intrinsic-height placeholders caused a target-spacing finding. Other confirmation runs scored 100 for accessibility; best practices and SEO scored 100 throughout. A mobile interactive-section layout correction and subsequent checks are recorded below. Current desktop performance scores are 97 for the homepage and 99 for booking; mobile scores are 68 and 73. Earlier desktop readings during regression work were 84 and 87, so confirmation measurements were taken after the other browser jobs finished. Both sets of raw evidence are retained in `verification/premium-redesign/additional/performance/` and `performance-confirmation/`.

These are single local laboratory readings, not field Core Web Vitals or a proven cross-device improvement. Mobile main-thread blocking remains a material performance limitation. The shared stylesheet adds about 17 KB of uncompressed CSS; no dependencies, fonts, external scripts or animation libraries were added for this supplement. Existing route-level form loading and image optimization remain.

## Final mobile target-spacing correction

The original `content-visibility: auto` shortcut used an 800px intrinsic placeholder for every homepage section. After increasing typography, offscreen service cards could extend beyond that estimate during automated hit-testing and obscure the measured area of coverage controls. The final CSS keeps real mobile layout bounds for interactive service, coverage, gallery, industry, resource and FAQ sections; desktop offscreen rendering is preserved. This changes rendering strategy, not visible design, content or booking logic.

After the correction, English/Korean homepage checks at 360, 390, 412, 768 and 1440px find **zero WCAG 2.2 AA violations**, including target size. All 80 pages at 360/390px were rechecked and merged with the unchanged wider-layout evidence: 480 total page/width cases remain passing. The mobile screenshot was refreshed. [WCAG 2.2 results](verification/premium-redesign/additional/wcag22-targets.json).

The final homepage-only Lighthouse recheck reports:

| Profile | Performance | Accessibility | Best practices | SEO | LCP ms | TBT ms | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| desktop | 97 | 100 | 100 | 100 | 722 | 128 | 0.0001 |
| mobile | 65 | 100 | 100 | 100 | 1835 | 4114 | 0 |

These readings supersede the homepage scores in the earlier confirmation table. Booking rendering was unchanged by the homepage-only correction; its confirmation scores remain 99 desktop/73 mobile. The final homepage performance score is 97 desktop/65 mobile. Mobile main-thread blocking and Speed Index remain limitations; no field Core Web Vitals or universal performance improvement is claimed. This limitation is explicit for owner review before deployment. Raw final homepage reports are under `verification/premium-redesign/additional/performance-layout-fix/`.

Release follow-up: the owner subsequently authorized a single release after final passing checks. This document records the local redesign review; consult redesign-release-verification-report.md for final regression, deployment and live evidence.
