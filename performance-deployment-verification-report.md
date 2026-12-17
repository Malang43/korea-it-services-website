# Production deployment and performance verification

8 December 2026. Website: https://onsiteitdesk.com.

## Actual release status

**Deployed:** `1e831013c2d4c08b7cc8f869348e10721cc182df` — [GitHub commit](https://github.com/Malang43/korea-it-services-website/commit/1e831013c2d4c08b7cc8f869348e10721cc182df).

One consolidated commit and one authorized push to `main` completed. Netlify's custom domain and public project hostname both served this exact `build-commit` at **06:55:06 UTC / 11:55:06 Pakistan time**, with HTTP 200, `Server: Netlify` and `X-Robots-Tag: noindex, follow`. The old release was still present at the first polling request; success was reported only after both hosts exposed the new SHA. No local preview server was started or attempted during this deployment task. No redesign, paid subscription, DNS change or email environment change was performed.

Evidence: [deployment polling](verification/performance-2026-12-08/post-deploy/deployment.json), [80-page release verification](verification/performance-2026-12-08/post-deploy/release-verification.json).

## Actual post-deployment performance results

Lighthouse 13.7.0, Chrome 153, three samples per route/profile: **24 valid post-deployment audits**. The badge remained enabled in every sample. All valid final samples have the intended measured profile and no Lighthouse run warnings. Audits ran serially after the production browser tests finished. Host benchmark indices ranged from 551.5 to 1218.5, versus 671 to 1298.5 across the retained baseline, so timing differences are observational and not a controlled causal estimate. No second set of 60 pre-deployment audits was performed.

### Comparable mobile before/after medians

Pairs are before → after. FCP and LCP are seconds; TBT is milliseconds; CLS is unitless. The baseline is production f48ef89; after is production 1e83101.

| Page | Performance | FCP s | LCP s | TBT ms | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 67 → 67 | 1.314 → 1.307 | 1.314 → 1.307 | 3577.5 → 3027.0 | 0.0037 → 0.0037 |
| `/ko/` | 68 → 66 | 1.429 → 1.457 | 1.429 → 1.457 | 2845.5 → 2442.5 | 0.0037 → 0.0037 |
| `/ko/insights/rack-and-stack-readiness/` | 82 → 74 | 1.157 → 1.040 | 1.157 → 1.040 | 683.0 → 1495.0 | 0.0028 → 0.0028 |
| `/services/network-infrastructure/` | 79 → 75 | 1.443 → 1.155 | 1.743 → 1.455 | 598.0 → 1329.5 | 0.0037 → 0.0028 |

Homepage mobile TBT medians decreased, but performance scores did not uniformly improve. Mobile service/article TBT increased and their performance scores fell. The JavaScript reduction is verified independently; it must not be presented as a guaranteed timing improvement.

### Genuine desktop post-deployment medians

**Before values: unavailable.** Historical desktop-labelled production data was mobile, and localhost reports are not equivalent hosted baselines. These are actual desktop after values, not a before/after percentage comparison.

| Page | Performance | FCP s | LCP s | TBT ms | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 88 | 1.111 | 1.111 | 163.5 | 0.0009 |
| `/ko/` | 87 | 0.858 | 0.858 | 234.0 | 0.0009 |
| `/ko/insights/rack-and-stack-readiness/` | 92 | 0.568 | 0.568 | 218.0 | 0.0009 |
| `/services/network-infrastructure/` | 98 | 0.566 | 0.571 | 114.0 | 0.0009 |

All final cohort medians meet the FCP <=1.8 s, LCP <=2.5 s and CLS <=0.1 targets. Mobile TBT remains above 200 ms on every sampled route. Desktop TBT meets 200 ms for English home and the network page, but not Korean home/article. Performance 90+ is met on desktop network/article, not on the other cohort medians. Best Practices medians are 100; accessibility medians are 97-100. SEO remains 66-69 with indexing deliberately disabled.

The English desktop homepage accessibility median of 97 includes an offscreen map-note contrast flag: Lighthouse treated its background as white. A separate real-browser check scrolled the note into view, confirmed the dark radial-gradient background, and found zero violations in the focused map section. The score remains recorded as 97; this follow-up does not rewrite the audit or certify the whole page. See [focused contrast check](verification/performance-2026-12-08/post-deploy/map-note-contrast.json).

Evidence: [before/after data](verification/performance-2026-12-08/post-deploy/comparison.json), [all final median metrics](verification/performance-2026-12-08/post-deploy/medians.csv), [final samples/settings/diagnostics](verification/performance-2026-12-08/post-deploy/summary.json). Original JSON reports and browser performance traces are retained in that directory.

## Preserved optimization and checks

The production homepage's modern initial script files were fetched and measured after deployment: **495,363 decoded bytes**, matching the verified optimized build, versus **545,956 bytes** in the retained baseline. The complete **50,593-byte reduction (50.6 decimal KB; 9.3%)** is preserved in the served release. These are decoded JavaScript sizes, not billed bandwidth or a promised percentage speed improvement. All fetched chunks returned 200; the request-form, full service-description and lightbox implementation markers are absent from the initial set. See [served bundles](verification/performance-2026-12-08/post-deploy/served-bundles.json).

Pre-push checks passed: full ESLint, TypeScript, optimized production build, existing request/provider fixture tests, pricing/indexing tests, and build-artifact checks. The request form implementation after the extracted booking search is byte-equivalent after normalizing line endings. Approved gallery photo data is unchanged. Resend server code, email templates, API handler and indexing gate have no release diff. The six historical report edits that predated this work remain preserved and uncommitted.

Production browser checks passed on all 80 pages. The 64 page/viewport combinations cover 360, 375, 390, 414, 768, 1024, 1366 and 1440 px, with zero horizontal-overflow or broken-English-heading-word failures. Navigation, region selection, lazy gallery opening/closing and booking-search navigation passed, with no captured page runtime errors. Five sampled axe audits reported zero violations; this does not establish complete manual WCAG conformance. See [browser checks](verification/performance-2026-12-08/post-deploy/browser-audit.json) and [accessibility checks](verification/performance-2026-12-08/post-deploy/accessibility.json).

The mobile booking/quotation suite passed success, partial acknowledgement, provider failure, POST rate-limit and initial GET rate-limit scenarios against the deployed page code, with API requests intercepted by test fixtures. No customer request or live email was sent. Independently, the real production contact status endpoint returned HTTP 200 with `enabled: true`, an available request token and `Cache-Control: no-store`; no token was saved. This confirms delivery remains enabled, not that a new live Resend delivery was exercised. See [contact health](verification/performance-2026-12-08/post-deploy/contact-health.json).

## Metadata, headings and indexing safeguards

All **80/80** public pages returned 200 and the deployed SHA. All have unique titles and descriptions, the correct document language, one primary H1, production canonicals, reciprocal English/Korean/x-default hreflang, Open Graph/Twitter metadata, parseable structured data and both meta/header noindex. HTTP and WWW return permanent redirects to the canonical HTTPS domain. No metadata or release-identity failures were found.

The stricter heading-order audit reported **six existing H1-to-H3 skips**:

- `/services/` and `/ko/services/`
- `/industries/` and `/ko/industries/`
- `/capability-statement/` and `/ko/capability-statement/`

The same skips are present in the retained pre-deployment HTML. They are not introduced by this release and are not multiple-H1 defects. The verifier intentionally reports these as failures rather than treating the entire heading hierarchy as passed. Correct or explicitly accept these remaining semantic issues before final search launch approval. They were not changed through a second, unauthorized push.

The XML sitemap returns 200 with **zero URLs**, and robots.txt does not advertise it. This is the intended pre-approval state. The release did not activate public indexing.

## Measurement correction and comparability

The old audit runner passed `preset: desktop` as a programmatic flag, which Lighthouse ignored. Its raw `configSettings` prove that the historical files labelled desktop actually used mobile emulation. **Those are not valid production desktop baselines.** The retained genuine desktop reports elsewhere are localhost measurements and cannot be substituted for hosted before values.

The local runner is corrected to pass Lighthouse's actual desktop configuration as its third argument and assert the measured `formFactor`. The summarizer also rejects mislabeled samples. Genuine desktop runs verify a 1350 px viewport and 1x CPU slowdown; mobile runs verify 412 px and 4x slowdown. These audit-tool corrections and the historical-report clarification remain local after the single authorized push; they do not change the deployed application.

Comparable mobile before/after results use only the three preassigned `mobile` samples for each selected route, under the same Lighthouse version and settings. This rule applies equally to before and after, rather than selecting runs by score. Mislabelled extra cohorts are retained as diagnostic evidence and are excluded from desktop comparisons. During the initial post-deployment mislabelled cohort, the English homepage produced additional mobile scores of 32, 39 and 64; the 32-point run warned that loading exceeded its time limit. These observations show substantial variability and are not hidden as a desktop result. The valid mobile comparison cohort is reported separately below.

The pre-deployment report has a prominent local correction, and [profile correction metadata](verification/performance-2026-12-08/profile-correction.json) records affected cohorts. A genuine hosted desktop before/after change cannot be quantified retrospectively from these files. No rollback or extra deployment was performed to manufacture a baseline.

## Netlify badge policy and measurement scope

The owner reported that disabling the Powered by Netlify badge on the current plan requires a paid upgrade and explicitly instructed that it remain enabled. No upgrade, bypass, CSS hiding, request blocking or audit-specific badge removal was attempted. The post-deployment raw HTML audit found the injected HUD on all 80 pages. Its observed costs are reported separately with the final timing data.

Badge cost attribution is observational: the HUD's transfer, script execution, forced reflow and layout-shift entries can be inspected, but they cannot be subtracted from total blocking time to predict an exact badge-free score. Other application/runtime, rendering, network and host CPU costs remain. These are laboratory measurements, not CrUX or real-user Core Web Vitals data.

### Separately observed HUD costs

All **24/24** final runs requested `/.netlify/scripts/hud?variant=public`. Median direct HUD-request transfer and bootup-attributed diagnostics are below. Execution/attributed work values are measured diagnostic milliseconds, not an additive estimate of TBT savings.

| Page | Profile | HUD transfer KiB | HUD scripting ms | HUD parsing ms | HUD-attributed total work ms |
| --- | --- | ---: | ---: | ---: | ---: |
| `/` | desktop | 11.0 | 12.2 | 4.2 | 68.0 |
| `/` | mobile | 10.9 | 56.2 | 11.0 | 283.5 |
| `/ko/` | desktop | 11.0 | 17.7 | 3.0 | 70.5 |
| `/ko/` | mobile | 10.9 | 57.9 | 11.9 | 296.5 |
| `/ko/insights/rack-and-stack-readiness/` | desktop | 11.0 | 17.8 | 4.3 | 74.2 |
| `/ko/insights/rack-and-stack-readiness/` | mobile | 11.0 | 71.8 | 16.1 | 276.7 |
| `/services/network-infrastructure/` | desktop | 11.0 | 14.1 | 3.4 | 59.1 |
| `/services/network-infrastructure/` | mobile | 11.0 | 41.8 | 15.0 | 340.0 |

The selected final forced-reflow insights did not attribute any reflow entry directly to the HUD URL; this is not proof of zero reflow or zero iframe cost. Badge wrapper/iframe nodes appear in layout-shift diagnostics. Homepage main-thread diagnostics also attribute substantial work to the document, runtime bundles and unattributable activity. The roughly 11 KiB HUD request and its directly attributed CPU work are only the identifiable portion of its impact. No exact badge-free score, saved TBT, or claim that the badge is the sole remaining bottleneck is supported without a permitted controlled comparison.

See [HUD diagnostics for every final sample](verification/performance-2026-12-08/post-deploy/hud-diagnostics.json). The badge remains enabled as instructed, and no subscription was purchased.

## Prepared search-indexing activation — not executed

Keep current approvals unchanged until final owner approval. After approval, the exact non-secret Netlify variables are:

| Variable | Required value | Context |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://onsiteitdesk.com` | Production build; preserve the existing correct origin |
| `SEARCH_LAUNCH_APPROVED` | `true` | Production build only |
| `SEARCH_INDEXING_APPROVED` | `true` | Production build only |
| `CONTENT_PUBLICATION_APPROVED` | `true` | Production build only |

The gate additionally requires `NODE_ENV=production`, `NETLIFY=true` and `CONTEXT=production`, normally provided by Netlify/Next's production build. `VERCEL_ENV` must not be `preview` or `development`. Do not force preview contexts through this guard. All approval values are the literal lowercase string `true`.

These are **build-time controls**. After setting the approved values, trigger a new Netlify production build/deployment of the approved source. Changing dashboard values alone will not replace already-generated page metadata, response headers, robots.txt or sitemap.xml. No email variable or DNS record needs to change for indexing.

Before submission to search engines, verify the new approved build:

1. Eligible English/Korean pages have indexable robots metadata and no `X-Robots-Tag: noindex` response header.
2. `/sitemap.xml` contains **76 localized URLs**: 40 pages per language minus the contact and privacy pages. Each pair retains reciprocal language alternates.
3. robots.txt advertises `https://onsiteitdesk.com/sitemap.xml` and continues excluding API/verification routes and GPTBot as currently configured.
4. Contact and privacy remain noindex and absent from the sitemap; preview deployments remain noindex.
5. Recheck canonicals, hreflang, redirects and the remaining heading-order issues. Do not infer a 95+ SEO score solely from changing flags.
6. Submit the sitemap in the existing verified search-engine webmaster accounts after final approval. No search-engine submission was made by this deployment task.

No indexing approvals, Netlify account settings, email environment variables or DNS records were changed.

## Final production recheck

At 2026-12-08T07:15:29.265Z, both production hosts still served 1e831013c2d4c08b7cc8f869348e10721cc182df with the canonical custom-domain URL, noindex response headers and the badge script. The sitemap still returned HTTP 200 with zero URLs, and contact status returned HTTP 200 with delivery enabled. [Final state evidence](verification/performance-2026-12-08/post-deploy/final-state.json). GitHub main independently matched the deployed commit. Only one GitHub push was performed.
