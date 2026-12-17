# Netlify live verification

1 December 2026. Primary site: https://korea-it-services-website.netlify.app/. Repository: https://github.com/Malang43/korea-it-services-website, branch main. Vercel remains disconnected.

## Verified baseline

The initial public Netlify site returned 200 for all **70 content routes**, 35 per language. Chrome/Playwright examined each at desktop 1440×900, laptop 1366×768, tablet 768×1024, mobile 390×844 and small mobile 360×800: **350 layout checks**. No authentication challenge, route failures, page overflow or runtime page errors occurred. All 70 page titles and descriptions were unique. Canonicals matched the Netlify route, image alt text was present, and X-Robots-Tag remained `noindex, follow`.

The observed live response headers included Netlify server identification, durable/edge caching, CSP, nosniff, frame denial, referrer/permissions policies and HSTS. These are measured public responses, not dashboard configuration assumptions.

## Local release verification

The release remains a Next.js App Router deployment with 70 prerendered content routes, prerendered social images and metadata endpoints. The contact route remains a disabled Node route handler. Before the one authorized push, lint (zero warnings), TypeScript, build (145 generated outputs), pricing/origin tests and local-only contact-validation tests passed. Detailed local outcomes are collected in `verification/netlify-final-refinement/local/results.json` and `interactions.json`.

The final local browser run passed **70/70 routes and 350 viewport checks**, 20 legacy permanent redirects, disabled contact GET/POST, true 404, empty sitemap, new social PNG checks, and bilingual calculator/export/language interactions. Extended checks passed map buttons and keyboard selection, provincial reference handling, mega menus at desktop/compact widths, gallery focus/escape and FAQ behavior. Seventy-eight unique internal/asset resources returned 200, all nine distinct service diagrams were verified, and the interaction tour generated **zero API requests**. Twenty axe accessibility audits (five representative page types × two languages × desktop/mobile) reported **zero WCAG 2/2.1/2.2 A/AA violations**; this is not a manual conformance certification.

Checks include five viewport widths, actual image decoding, canonical/hreflang/JSON-LD/noindex, permanent redirects, 404s, sitemap, social PNGs, calculator inputs and clipboard/download, both-language navigation, map selection, menus, gallery lightbox, FAQ, form disabled state, local-only form validation and accessible alternatives. No actual enquiry is submitted.

## Final live deployment verification — complete

The public Netlify deployment serves **655fd7f66c7ea0e792413de3f502c8e4a056582e**. The `build-commit` meta tag matched this exact SHA on all 70 content routes. Both new map assets returned 200 and their decoded bytes matched the verified local release assets. This establishes the served release identity directly, rather than inferring deployment success from a GitHub push.

The user resolved the earlier deployment configuration issue by recreating NEXT_PUBLIC_SITE_URL as a non-secret variable. That dashboard action is user-reported; this verification did not change environment variables. The actual public metadata origin was independently verified on every route.

| Final live check | Result |
| --- | --- |
| Public content routes | 70/70 HTTP 200, correct English/Korean document language and one H1 |
| Responsive layout | 350 checks: 1440×900, 1366×768, 768×1024, 390×844, 360×800; no page-level horizontal overflow |
| Images and console | All page images decoded; no broken images or unexpected runtime/console errors |
| Metadata | 70 unique titles and descriptions; correct Netlify canonicals, reciprocal en/ko/x-default hreflang, Open Graph/Twitter URLs/images and parseable JSON-LD; no localhost or Vercel origin in checked metadata |
| Social artwork | All 70 page-specific PNG endpoints returned 200 with image/png |
| Publication safeguards | Noindex meta and X-Robots-Tag on every content route; intentionally empty sitemap and no sitemap advertising in robots.txt |
| Navigation | Desktop CTA remains inside laptop width; compact menus at 1180/1100/360px, mega menus, Escape handling and equivalent English/Korean pricing switch pass |
| Redirects and missing routes | 20 legacy permanent redirects pass; unknown route returns true 404 |
| Pricing | Bilingual selections, engineers/days/hours, remote travel disable/reset, nonbinding quotation-required total, invalid-input blocking, clipboard and text download pass; no numeric rates invented |
| Maps | Live coastline/world files match release hashes; ten sourced markers, uniform UTM placement, no label overlaps at five widths in both languages; all city-dot clicks, keyboard selection and Gyeonggi-do/Suwon reference pass |
| Service and gallery graphics | All nine distinct workflow diagrams present; approved images, gallery focus/escape, image hover zoom and FAQ open state pass |
| Hover and motion | Card elevation/shadow, image zoom, process icon feedback, marker highlight and selected engagement feedback pass; global route animation runs when visible and becomes none under reduced motion |
| Extended accessibility | 20 axe audits across five page types, two languages and desktop/mobile: zero automated WCAG 2/2.1/2.2 A/AA violations; two additional pricing interaction audits also pass |
| Resources and compute | 78 unique internal/asset resources returned 200; representative interaction tour generated zero API requests |
| Contact delivery | GET returns 200 with enabled:false and no-store; an empty validation-only POST returns 503 with code:disabled; cross-origin empty POST returns 403; submit controls remain disabled |

No actual customer enquiry was sent. No critical issue requiring source changes or deployment was identified. Automated accessibility results are not a full manual conformance certification. Hosted Lighthouse measurements are recorded in final-performance-report.md separately from the earlier local and baseline runs.

## Evidence and report status

Final live screenshots, map close-ups, mobile/laptop captures, mega menus, exported estimates and machine-readable results are under `verification/netlify-final-refinement/live/`. Important files: results.json, interactions.json, geography-hover.json, projection-check.json and delivery-safeguards.json. Deployment identity is in deployment.json and final-deployment-state.json at the parent evidence directory.

The earlier failed publication observations are retained only as historical evidence in initial-deployment-delay.json. They no longer describe the current deployment. The site is public, noindex remains enabled, and real enquiry delivery remains disabled.

Only the requested local reports and ignored verification evidence were updated during resumed verification. No application source, environment settings or business configuration was changed; no GitHub push or deployment was triggered. Vercel remains disconnected. These post-deployment report updates are intentionally local and unpushed.

Final hosted Lighthouse performance scores were 58 (English home), 64 (Korean home), 85 (network service) and 78 (contact), with accessibility and best practices 100 on each. Homepage repeat scores were 64 and 63. Homepage main-thread blocking remains a noncritical follow-up; no source change or deployment was made. Detailed measured values and limitations are in final-performance-report.md.
