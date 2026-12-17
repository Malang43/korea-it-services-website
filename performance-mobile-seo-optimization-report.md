# Performance, mobile UX and technical SEO audit

8 December 2026. Website: https://onsiteitdesk.com. Production commit: f48ef89753f871fa7fe5e847fdf1fc7428ddadb8.

This is the predeployment audit. Its release-state section records the state at that time; subsequent production deployment and before/after measurements are recorded separately after the authorized single push.

**Measurement correction discovered during post-deployment verification:** the original programmatic runner ignored its desktop preset flag. All 60 original runs actually used mobile settings. The rows formerly labelled desktop are additional mobile cohorts, not valid desktop baselines. They are relabelled below and must not be compared with genuine desktop runs. See the subsequent deployment report and verification/performance-2026-12-08/profile-correction.json.

## Measurement protocol and limitations

Actual Lighthouse 13.7.0 navigation audits in headless Chrome 153 on this Windows machine: 10 representative pages x 2 nominal cohorts x 3 samples = **60 production measurements, all using mobile settings**. These are per-metric medians of three samples, not a single selected run. Both original cohorts used Lighthouse's standard simulated mobile network and 4x CPU slowdown. The historical desktop labels were invalid; there is no genuine production desktop baseline from this capture. All settings, sample timestamps, benchmark indices, diagnostics and request lists are retained in the JSON evidence. No scripts, resources, functionality or indexing restrictions were bypassed for scoring. Lighthouse browser runs were serial; builds and browser screenshot tests ran afterward. The initial raw-HTML crawl and lightweight source inspection overlapped some runs. The host benchmark index ranged from 671 to 1298.5, so CPU variability is material. These measurements establish observed lab behavior, not a controlled causal percentage improvement.

No CrUX, Search Console or real-user monitoring dataset was obtained. Lighthouse TBT is a laboratory diagnostic and is not field INP. These results do not establish real-user Core Web Vitals compliance.

Full machine-readable results: [all median metrics](verification/performance-2026-12-08/production/medians.csv), [individual samples and diagnostics](verification/performance-2026-12-08/production/summary.json). Original Lighthouse reports and browser-compatible traces are beside these files; the evidence directory is locally retained and Git-ignored.

## Production scores

| Page | Profile | Performance | Accessibility | Best Practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| `/` | Additional mobile (mislabelled) | 79 | 100 | 100 | 69 |
| `/` | Mobile | 67 | 100 | 100 | 69 |
| `/book-engineer/` | Additional mobile (mislabelled) | 80 | 100 | 100 | 66 |
| `/book-engineer/` | Mobile | 79 | 100 | 100 | 66 |
| `/get-quotation/` | Additional mobile (mislabelled) | 79 | 100 | 96 | 66 |
| `/get-quotation/` | Mobile | 79 | 100 | 96 | 66 |
| `/insights/network-change-readiness/` | Additional mobile (mislabelled) | 80 | 100 | 100 | 66 |
| `/insights/network-change-readiness/` | Mobile | 76 | 100 | 100 | 66 |
| `/ko/` | Additional mobile (mislabelled) | 73 | 100 | 100 | 69 |
| `/ko/` | Mobile | 68 | 100 | 100 | 69 |
| `/ko/insights/rack-and-stack-readiness/` | Additional mobile (mislabelled) | 77 | 100 | 100 | 66 |
| `/ko/insights/rack-and-stack-readiness/` | Mobile | 82 | 100 | 100 | 66 |
| `/pricing/` | Additional mobile (mislabelled) | 64 | 100 | 100 | 66 |
| `/pricing/` | Mobile | 77 | 100 | 100 | 66 |
| `/service-areas/` | Additional mobile (mislabelled) | 79 | 100 | 100 | 66 |
| `/service-areas/` | Mobile | 76 | 100 | 100 | 66 |
| `/services/network-infrastructure/` | Additional mobile (mislabelled) | 78 | 100 | 100 | 69 |
| `/services/network-infrastructure/` | Mobile | 79 | 100 | 100 | 69 |
| `/services/server-data-center/` | Additional mobile (mislabelled) | 83 | 100 | 100 | 66 |
| `/services/server-data-center/` | Mobile | 78 | 100 | 100 | 66 |

SEO scores of 66-69 reflect the retained pre-launch noindex gate; the score varies with the applicable audit set. The only failing scored SEO audit on the sampled homepage, booking page and article was `is-crawlable`. These results are not a claim of 95+ SEO readiness after approval. Quotation Best Practices medians are 96 because repeated audit visits generated HTTP 429 from the contact availability endpoint. One server-service sample also recorded a 429, while that group's median remained 100. The rate limiter and truthful unavailable/rate-limit UI remain intact; no real booking or quotation was submitted. Automated accessibility scores do not establish full WCAG conformance.

## Production loading and responsiveness

FCP, Speed Index and LCP are seconds; TBT is milliseconds; CLS is unitless.

| Page | Profile | FCP s | Speed Index s | LCP s | TBT ms | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| `/` | Additional mobile (mislabelled) | 1.436 | 2.337 | 1.436 | 932.0 | 0.0037 |
| `/` | Mobile | 1.314 | 4.937 | 1.314 | 3577.5 | 0.0037 |
| `/book-engineer/` | Additional mobile (mislabelled) | 1.361 | 2.391 | 1.361 | 830.5 | 0.0037 |
| `/book-engineer/` | Mobile | 1.252 | 2.697 | 1.252 | 920.0 | 0.0037 |
| `/get-quotation/` | Additional mobile (mislabelled) | 1.272 | 2.413 | 1.272 | 926.0 | 0.0037 |
| `/get-quotation/` | Mobile | 1.238 | 2.944 | 1.238 | 895.5 | 0.0037 |
| `/insights/network-change-readiness/` | Additional mobile (mislabelled) | 1.337 | 3.718 | 1.337 | 477.0 | 0.0037 |
| `/insights/network-change-readiness/` | Mobile | 1.191 | 2.822 | 1.191 | 1118.0 | 0.0037 |
| `/ko/` | Additional mobile (mislabelled) | 1.379 | 4.039 | 1.379 | 1311.5 | 0.0037 |
| `/ko/` | Mobile | 1.429 | 5.482 | 1.429 | 2845.5 | 0.0037 |
| `/ko/insights/rack-and-stack-readiness/` | Additional mobile (mislabelled) | 1.233 | 2.661 | 1.233 | 1084.0 | 0.0028 |
| `/ko/insights/rack-and-stack-readiness/` | Mobile | 1.157 | 2.744 | 1.157 | 683.0 | 0.0028 |
| `/pricing/` | Additional mobile (mislabelled) | 1.965 | 13.014 | 1.965 | 1299.5 | 0.0037 |
| `/pricing/` | Mobile | 1.563 | 3.551 | 1.563 | 776.5 | 0.0037 |
| `/service-areas/` | Additional mobile (mislabelled) | 1.368 | 3.855 | 1.368 | 801.0 | 0.0037 |
| `/service-areas/` | Mobile | 1.694 | 3.753 | 1.694 | 704.5 | 0.0037 |
| `/services/network-infrastructure/` | Additional mobile (mislabelled) | 1.579 | 2.483 | 1.879 | 921.5 | 0.0037 |
| `/services/network-infrastructure/` | Mobile | 1.443 | 5.295 | 1.743 | 598.0 | 0.0037 |
| `/services/server-data-center/` | Additional mobile (mislabelled) | 1.410 | 4.171 | 1.410 | 514.0 | 0.0037 |
| `/services/server-data-center/` | Mobile | 1.645 | 5.461 | 1.645 | 872.5 | 0.0037 |

## Production execution and resource diagnostics

Execution/main-thread values are milliseconds. Unused JS/CSS are Lighthouse estimated wasted KiB, not proof that those bytes can safely be deleted. Zero unused CSS means this audit reported no above-threshold savings, not that every rule is used. Transfer is actual audited network transfer in KiB. Render-blocking values are Lighthouse estimated savings in milliseconds.

| Page | Profile | JS execution ms | Main thread ms | Unused JS KiB | Unused CSS KiB | Transfer KiB | Blocking savings ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | Additional mobile (mislabelled) | 961.7 | 3681.6 | 50.6 | 0.0 | 401.1 | 103 |
| `/` | Mobile | 1301.3 | 8701.6 | 50.8 | 0.0 | 401.2 | 100 |
| `/book-engineer/` | Additional mobile (mislabelled) | 765.3 | 3239.6 | 48.9 | 0.0 | 240.1 | 110 |
| `/book-engineer/` | Mobile | 882.2 | 3424.6 | 47.2 | 0.0 | 240.2 | 109 |
| `/get-quotation/` | Additional mobile (mislabelled) | 847.6 | 5171.5 | 47.5 | 0.0 | 239.4 | 124 |
| `/get-quotation/` | Mobile | 776.8 | 5136.2 | 48.7 | 0.0 | 239.4 | 122 |
| `/insights/network-change-readiness/` | Additional mobile (mislabelled) | 736.5 | 3620.9 | 51.1 | 0.0 | 239.3 | 127 |
| `/insights/network-change-readiness/` | Mobile | 966.4 | 3961.6 | 49.5 | 0.0 | 239.3 | 127 |
| `/ko/` | Additional mobile (mislabelled) | 1002.0 | 4739.7 | 49.4 | 0.0 | 465.6 | 102 |
| `/ko/` | Mobile | 1336.6 | 7318.2 | 50.8 | 0.0 | 465.6 | 104 |
| `/ko/insights/rack-and-stack-readiness/` | Additional mobile (mislabelled) | 760.2 | 3829.6 | 51.1 | 0.0 | 360.2 | 127 |
| `/ko/insights/rack-and-stack-readiness/` | Mobile | 860.8 | 3260.4 | 51.1 | 0.0 | 360.2 | 129 |
| `/pricing/` | Additional mobile (mislabelled) | 846.1 | 5277.6 | 49.1 | 0.0 | 253.9 | 116 |
| `/pricing/` | Mobile | 4474.5 | 8616.2 | 50.5 | 0.0 | 253.9 | 112 |
| `/service-areas/` | Additional mobile (mislabelled) | 3019.0 | 4893.0 | 49.5 | 0.0 | 239.5 | 105 |
| `/service-areas/` | Mobile | 878.1 | 4024.4 | 49.6 | 0.0 | 239.5 | 130 |
| `/services/network-infrastructure/` | Additional mobile (mislabelled) | 870.1 | 2823.2 | 49.7 | 0.0 | 281.3 | 108 |
| `/services/network-infrastructure/` | Mobile | 941.7 | 2835.9 | 49.7 | 0.0 | 281.3 | 102 |
| `/services/server-data-center/` | Additional mobile (mislabelled) | 1167.1 | 4333.3 | 51.1 | 0.0 | 243.0 | 116 |
| `/services/server-data-center/` | Mobile | 851.9 | 5149.2 | 49.2 | 0.0 | 243.1 | 107 |

Observed render-blocking resources:

- `https://onsiteitdesk.com/_next/static/chunks/3m9aws7g_05sp.css`
- `https://onsiteitdesk.com/_next/static/chunks/42d1xzsr4ztcg.css`
- `https://onsiteitdesk.com/_next/static/chunks/3r3rh_u98y4ah.css`

## Blocking-time investigation and implementation

The first English mobile trace contains a 1,017.939 ms `EvaluateScript` event attributed to `/.netlify/scripts/hud?variant=public`, a 649.177 ms layout event, and a 277.055 ms style update. Lighthouse's forced-reflow insight attributes 926.347 ms to the HUD. Its first-run main-thread breakdown includes 4,660.484 ms of style/layout work and 1,899.916 ms of script evaluation. These are observed attributions from one trace, not proof that removing the HUD would eliminate all blocking. The React/runtime bundle also accounts for substantial execution. See [trace tasks](verification/performance-2026-12-08/trace-top-tasks.json) and the original traces.

[Netlify documents](https://docs.netlify.com/manage/projects/powered-by-netlify-badge/) that its badge is injected at the edge and has a plan-dependent project setting. The documented setting is **Project configuration > General > Powered by Netlify badge**. If the current plan permits disabling it, that change takes effect without a redeploy. Account settings were not accessed or changed, no paid plan was enabled, and the script was not hidden or blocked in any measurement. This hosting cost remains a genuine production blocker requiring a supported account-side resolution and a repeat hosted audit.

Source review found no animation library, continuous scroll handler, or requestAnimationFrame loop in the active presentation. The world map is already server rendered, with external SVG geography rather than thousands of hydrated geometry nodes. Korea's interactive map uses a small projected city dataset and retains keyboard selection. Animations are CSS based, honor reduced motion, and the world-map observer pauses them offscreen. These features were preserved.

Changes implemented:

- Moved the plain GET booking search into a Server Component. Native search navigation and manual-confirmation wording remain intact.
- Isolated forms and pricing behind dynamic imports inside a client boundary, retaining server rendering. This follows the installed Next.js guidance: importing a dynamic client component directly from a Server Component does not provide automatic client code splitting.
- Sent navigation and pricing only localized service labels and slugs, removing full bilingual service descriptions from those client inputs.
- Split navigation, brand markup, gallery and lightbox. The footer brand can render on the server; the gallery lightbox loads when opened and preserves native modal, Escape and focus behavior.
- Added native `content-visibility: auto` with intrinsic-size reservation for below-the-fold homepage sections. Their content remains in server HTML, accessible to navigation and search. This is normal browser rendering optimization, with no audit-specific logic.

Next's native Turbopack analyzer completed with snapshot `performance-2026-12-08`; its files are under `.next/diagnostics/analyze/`. A [homepage graph export](verification/performance-2026-12-08/home-analyzer.jsonl) and [build artifact inventory](verification/performance-2026-12-08/build-artifacts.json) are retained locally. Analyzer graph sizes include transitive modules and are not browser transfer measurements.

Initial homepage modern script files total **545,956 bytes before / 495,363 bytes after**, a reduction of **50,593 uncompressed bytes (9.3%)**. Summed local gzip estimates are 166,212 / 149,505 bytes. These exclude legacy nomodule and provider-injected scripts and are not measured CDN transfer savings. The final initial script set contains none of the request-form text, full service-description text or lightbox-close implementation used as bundle markers. No percentage TBT or hosted-score improvement is claimed from this size comparison.

## Mobile typography, layout and heading hierarchy

The current deployed release did **not** reproduce the externally reported English mid-word H1 break. It passed the actual browser word-range check at 360, 375, 390, 414, 768, 1024, 1366 and 1440 px. The source did contain inherited `overflow-wrap: anywhere` and `word-break: keep-all`; the new language-specific heading rules prevent emergency English word splitting, disable English heading hyphenation, and use normal Korean word breaking with strict language-aware line breaking. Homepage H1 sizing now uses `clamp(2rem, 4.05vw, 3.85rem)`, with balanced wrapping and a shrinkable hero column. The eight requested widths cover English/Korean homepages, English/Korean booking and quotation pages, pricing and service areas: **64 combinations** in production and in the final compiled-artifact browser check. Both sets had zero horizontal-overflow or split-heading-word failures. Screenshots are retained with the corresponding evidence.

Actual server HTML and browser DOM both confirmed exactly one H1 on all **80 deployed pages**. Final compiled HTML and hydrated browser DOM also confirmed one H1 on all 80 pages. The multiple-H1 claim is not supported by the current release. Major sections remain H2 and relevant subsections H3; visual typography is maintained through the existing classes. The English homepage H1 already identified the requested service and country. Explicit whitespace was added around its line breaks for correct text extraction. Its Korean equivalent and all nine requested descriptive homepage section headings are now implemented naturally in the corresponding language.

The final build's menu, map selection, gallery open/close and booking-search GET navigation passed browser interaction checks. The compiled-artifact test serves built HTML, JavaScript and fonts directly through Playwright request fulfillment without opening a listening server. Its image requests use the approved original WebPs, and its contact availability is a disabled fixture; it does not exercise a real Next image optimizer, HTTP caching, server API or email provider. It is useful for hydration, layout and interaction validation, not performance scoring or server integration verification. See [production browser results](verification/performance-2026-12-08/production/browser-audit.json) and [final artifact browser results](verification/performance-2026-12-08/static-build/browser-audit.json).

## Production consistency and stale content

All 80 production HTML responses returned 200 and build commit `f48ef89753f871fa7fe5e847fdf1fc7428ddadb8`. Each had one H1 and no matched obsolete enquiry-disabled statement. HTTP and WWW redirect with 301 to `https://onsiteitdesk.com/`. The Netlify hostname and canonical domain return the same build and metadata; the Netlify hostname's canonical also points to the production domain. Browser and Googlebot user agents returned identical HTML hashes within each hostname. Different hostnames have different response hashes, consistent with host-specific injected markup, while the build and metadata agree. No claim is made that the full responses across different hosts are byte-identical.

The production contact status endpoint returned HTTP 200 with `enabled: true`; no token was saved and no enquiry was sent. Obsolete enquiry-disabled wording was removed from legacy source metadata/contact copy and an unused Korean homepage component, while accurate manual review and scheduling confirmation remain. Deliberately non-submitting pricing-planner wording and legal/publication gates remain accurate and were preserved.

The evidence supports consistent current output. It cannot establish whether an external crawler's historical snapshot came from its cache, an earlier CDN object or an older deployment. No purge was performed without evidence of a current stale response. See [80-page raw HTML audit](verification/performance-2026-12-08/production/html-audit.json) and [deployment/UA comparison](verification/performance-2026-12-08/production/deployment-consistency.json). Authenticated Netlify deployment-dashboard state was not inspected; the served build markers are the public deployment evidence.

## Images and fonts

The approved hero retains eager, high-priority loading, a responsive `sizes`/`srcset`, and a reserved aspect-ratio container for the `fill` image. Gallery photos retain lazy loading and reserved frames. The inspected production mobile hero request was a 750 px WebP, 38,642 resource bytes, with Lighthouse estimating about 4.5 KiB of possible additional compression savings. That is a small opportunity relative to the demonstrated execution and layout costs. No approved image was replaced or quality aggressively reduced.

Next currently enables WebP and a one-day minimum image cache TTL. AVIF is not enabled by the application config; it was evaluated as an optional format rather than assumed to be active. Retaining the existing WebP assets avoids additional cold encoding cost without evidence of a worthwhile benefit on these images. Actual format negotiation and caching after deployment require a hosted check.

English uses a self-hosted, preloaded 49,040-byte Latin subset with `font-display: swap`. Korean preloads its common subset and uses unicode ranges plus the complete licensed fallback. The Korean subset was regenerated against active content, including the extracted booking search; it is **118,576 bytes**, compared with 119,020 bytes previously. The original 2,057,688-byte fallback remains available for uncommon future glyphs. No external font service was added. Production font-request evidence remains in the Lighthouse network diagnostics; a final hosted audit must verify the regenerated font's requests.

## Verification, remaining targets and release state

Passed: ESLint with zero warnings, TypeScript, the production build with the approved HTTPS origin, native Next bundle analysis, existing request-validation/provider-fixture tests, existing pricing/indexing-gate tests, 80-page production HTML and rendered heading checks, production interaction checks, and final compiled-artifact heading/layout/interaction checks. The mobile booking/quotation browser suite also passed success, partial acknowledgement, delivery failure and empty-body POST/GET 429 cases with all API calls intercepted. Axe found zero violations in the compiled homepage, English/Korean booking, quotation and privacy pages. These automated checks do not establish full WCAG conformance. All provider and submission checks used fixtures and sent no real email. Existing unrelated report edits were preserved.

The production performance 90+ and TBT <=200 ms targets were **not met** by these medians. Accessibility medians meet 95+, Best Practices medians meet 95+, and all measured CLS medians are below 0.1. Most FCP medians meet 1.8 s; the additional mobile pricing cohort is an exception. Measured LCP medians meet 2.5 s. SEO 95+ cannot be verified while the intentional pre-indexing gate remains active. Do not approve public indexing merely because local compilation passes.

No source changes have been committed, pushed or deployed in this task. Production still serves `f48ef89`, so the production tables above describe the existing release, not the optimized source. Once the changes are deployed and the supported Netlify badge setting is resolved, rerun `node scripts/audit-performance.mjs` and `node scripts/summarize-performance.mjs` into a separate output directory, plus the production HTML/browser checks. Compare equivalent hosted conditions and collect field data once available.

For a new hosted evidence set in PowerShell, use a fresh directory so completed historical samples are not reused:

```powershell
$env:AUDIT_OUTPUT = 'verification/performance-post-deploy'
node scripts/audit-performance.mjs
node scripts/summarize-performance.mjs $env:AUDIT_OUTPUT
node scripts/audit-html.mjs
node scripts/audit-layout.cjs
```

Audit tooling uses the existing optional Lighthouse/Playwright installation at `$env:TEMP/oit-browser/node_modules` and Chromium at `$env:LOCALAPPDATA/ms-playwright/chromium-1243/chrome-win64/chrome.exe`. These are audit dependencies, not additions to the deployed application.

Automatic approval review rejected starting the local Next preview server, including a loopback-only attempt, with only **"blocked by policy"** as the stated reason. Therefore post-change local-server Lighthouse, live local API checks and post-change hosted performance are unverified. The safe compiled-artifact browser fallback above does not replace those measurements. Search launch approval and all existing noindex controls remain unchanged.

## Search activation after final owner approval

Keep `SEARCH_LAUNCH_APPROVED=false` until final approval. To activate indexing later, set these non-secret variables in the **Netlify Production build context**, then rebuild/redeploy:

```text
NEXT_PUBLIC_SITE_URL=https://onsiteitdesk.com
SEARCH_LAUNCH_APPROVED=true
SEARCH_INDEXING_APPROVED=true
CONTENT_PUBLICATION_APPROVED=true
```

The gate also requires `NODE_ENV=production`, `NETLIFY=true`, and `CONTEXT=production`, normally supplied by the production build environment. Preview/development builds remain excluded. `VERCEL_ENV` must not be `preview` or `development`. No email setting or DNS change is required for search activation. These flags are compiled into metadata, headers, sitemap and robots output, so changing dashboard values without a new production build does not update the published pages.

The approved build should populate `/sitemap.xml` with **76 localized URLs** (40 pages per language minus the contact and privacy pages). Contact and privacy remain noindex and outside the sitemap. Verify eligible pages lose both meta and response-header noindex, canonicals/hreflang remain correct, robots advertises the sitemap, and the sitemap contains those 76 URLs before submitting it to search engines. None of these approvals is activated by this performance deployment.
