# Netlify live verification

1 December 2026. Primary site: https://korea-it-services-website.netlify.app/. Repository: https://github.com/Malang43/korea-it-services-website, branch main. Vercel remains disconnected.

## Verified baseline

The initial public Netlify site returned 200 for all **70 content routes**, 35 per language. Chrome/Playwright examined each at desktop 1440×900, laptop 1366×768, tablet 768×1024, mobile 390×844 and small mobile 360×800: **350 layout checks**. No authentication challenge, route failures, page overflow or runtime page errors occurred. All 70 page titles and descriptions were unique. Canonicals matched the Netlify route, image alt text was present, and X-Robots-Tag remained `noindex, follow`.

The observed live response headers included Netlify server identification, durable/edge caching, CSP, nosniff, frame denial, referrer/permissions policies and HSTS. These are measured public responses, not dashboard configuration assumptions.

## Local release verification

The release remains a Next.js App Router deployment with 70 prerendered content routes, prerendered social images and metadata endpoints. The contact route remains a disabled Node route handler. Before the one authorized push, lint (zero warnings), TypeScript, build (145 generated outputs), pricing/origin tests and local-only contact-validation tests passed. Detailed local outcomes are collected in `verification/netlify-final-refinement/local/results.json` and `interactions.json`.

The final local browser run passed **70/70 routes and 350 viewport checks**, 20 legacy permanent redirects, disabled contact GET/POST, true 404, empty sitemap, new social PNG checks, and bilingual calculator/export/language interactions. Extended checks passed map buttons and keyboard selection, provincial reference handling, mega menus at desktop/compact widths, gallery focus/escape and FAQ behavior. Seventy-eight unique internal/asset resources returned 200, all nine distinct service diagrams were verified, and the interaction tour generated **zero API requests**. Twenty axe accessibility audits (five representative page types × two languages × desktop/mobile) reported **zero WCAG 2/2.1/2.2 A/AA violations**; this is not a manual conformance certification.

Checks include five viewport widths, actual image decoding, canonical/hreflang/JSON-LD/noindex, permanent redirects, 404s, sitemap, social PNGs, calculator inputs and clipboard/download, both-language navigation, map selection, menus, gallery lightbox, FAQ, form disabled state, local-only form validation and accessible alternatives. No actual enquiry is submitted.

## Deployment identity and final verification

The commit subject is `Refine enterprise UI, Korea coverage map and Netlify performance`. This report is part of that source commit; resolve its hash using `git log -1 --format=%H -- netlify-live-verification-report.md`. The final handoff provides the literal pushed hash.

Every generated page now includes a `build-commit` meta tag populated by Netlify's build-time `COMMIT_REF`. After the GitHub push, the public response must expose the exact new SHA before final live testing begins. This verifies served release identity without assuming that a successful push proves a successful deployment. No separate manual deploy or Vercel connection is requested.

After release, repeat the route/viewport/interaction checks on the public origin and save final screenshots and results under `verification/netlify-final-refinement/live/`. Check the new coastline/world assets and nine service diagrams, public accessibility, Netlify metadata origin, noindex and disabled email. Final served-release status and post-push measurements are reported in the handoff and that local evidence; they cannot be predeclared in the same source commit that triggers deployment.

No domain, email, WhatsApp, LinkedIn, indexing, pricing policy or paid service is activated. Historical migration documentation is retained as history; production-facing privacy copy and environment example now use Netlify.
