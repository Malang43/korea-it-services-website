# Consolidated local regression report

15 December 2026. This is a local implementation report with explicit incomplete runtime/account checks, not production sign-off.

## Operational editor batch ? latest local evidence

The final disabled-publication build after editor fixes passed, including TypeScript; log: `verification/seo-2026-12-15/final-editorial-build.log`. The publication-enabled build also passed and confirmed request-time related-service rendering. No production deployment or CMS connection occurred. ESLint passed with zero warnings.

New workflow tests pass: eight-article daily queue, Seoul/UTC boundaries, approval-only privacy, incomplete translation saves/approval denial, edit withdrawal, collisions, stable identities, unsafe image rejection, session tampering/expiry/disabled state, origin and JSON body limits. Store tests pass atomic local persistence, concurrent revision conflicts, hosted mock rejection and mocked Supabase credentials/read/write/filter/cache options/outages. Direct handler tests pass login/cookie, protected reads/writes, create, stale revision, approve-only, schedule, withdraw, invalid references, cross-origin denial and exact blocking cache-tag invalidation calls. No real database SQL, external API writes, actual Next cache lifecycle or browser login transport is claimed.

Repeated affected regressions pass: article integrity/SEO fields, sitemap publication gates, approved profiles, pricing81 package combinations, USD472/1888 examples and customer/owner email pricing12 combinations, request validation/mocked full/partial delivery failures and legacy indexing/origin guards. Offline build audit:106 pages, unique metadata/heading/canonical/hreflang/schema checks; zero broken links, missing fragments, missing image alt or orphan pages. Offline component renders cover16 article translations and2 hubs including search/escaping/schema.

Final HTTP status, hydration, authenticated editor interactions, real Supabase permissions and Netlify cache tests remain pending. Exact previously rejected startup commands and owner manual acceptance steps are in `browser-runtime-testing-instructions.md`. Offline screenshot results are recorded separately below; previous evidence is retained in `verification/seo-2026-12-15/offline-browser-before-editorial-batch/`.



| Check | Result and scope |
|---|---|
| Production build / TypeScript | Pass; optimized local build, no deployment |
| ESLint | Pass with zero-warning policy |
| Package pricing | Pass: 81 level/package/engineer/day/additional-hour combinations, USD 472/1,888 examples, pending charges, input bounds and booking parity |
| Existing pricing | Pass: legacy unknown rates, synthetic rate fixtures, indexing/origin guards |
| Server recomputation / emails | Pass: approved rate combinations and mocked customer/owner templates; client prices ignored |
| Request security and failures | Pass: validation, consent, bounds, escaping, origin/size/honeypot guards, disabled preview, retries and mocked full/partial delivery failures |
| Engineer publication | Pass: existing 16 safeguards, ten approved records, public/private separation and profile/rate/language checks |
| Final built HTML | Pass: 106 pages with unique titles/descriptions, one H1, heading hierarchy, canonical/hreflang, JSON-LD and preview noindex |
| Internal links and discovery | Pass: 106 built pages, no broken internal anchors, missing fragments, images without alt or orphan pages after restoring a Capabilities discovery path |
| Public redirects / language pairs | Pass: 22 current legacy/origin redirect chains and reciprocal EN/KO/x-default across 80 production baseline pages |
| Company identity / review links | Pass in built Organization graphs: TechBehemoths company URL included; Clutch review form excluded |
| Article model | Pass: eight complete bilingual drafts, references, unique slugs, approval identity/digest, key-order-stable CMS round trips, edited-content invalidation, future/draft privacy and explicit schedule boundaries |
| CMS adapters | Pass with mocks: default off, hosted mock rejection, credential checks, server authenticated reads, 60-second cache settings, malformed/oversized/failure paths and Contentful/Sanity filtering; no real provider calls |
| Sitemap composition | Pass: off produces zero entries; 102 search-eligible static URLs; 120 with eight synthetic eligible bilingual articles; drafts/future content/empty hub excluded; language alternates and known guide dates retained |
| Article SSR and search | Pass offline: 16 article language pages plus two hubs; structured JSON, escaped markup and search filtering |
| Offline visual review | 36 desktop/mobile screenshots; no horizontal overflow or broken images. Four mobile samples passed the configured WCAG A/AA scan |
| Dependency audit | npm production dependency audit reports zero known vulnerabilities; not a complete security guarantee |
| IndexNow | Dry run prepared 80 live sitemap URLs; zero submission POSTs; ownership endpoint defaults off |

## Runtime/browser limits

Earlier checks in this session passed 20 profile routes and two directories over HTTP. Existing mobile booking/quotation UI tests also passed with all delivery requests intercepted. These are not a final hydrated regression of the completed batch.

The subsequent 106-route HTTP run identified heading gaps on industry/capability pages and dynamic route failures because the local start command lacked the required runtime `NEXT_PUBLIC_SITE_URL`. The headings were fixed without changing the layout, and final built-HTML checks now pass. Corrected local server startup attempts were rejected by automatic approval review with only “blocked by policy.” No production start/deploy was attempted and the restriction was not bypassed.

Consequently, final HTTP blog/sitemap delivery, interactive blog search, final calculator-to-quotation browser carryover, full keyboard/mobile navigation, real provider caching/import permissions and final live form regression remain incomplete. Offline snapshots do not exercise hydration, same-origin API behavior, optimized image delivery or self-hosted font delivery. The provided browser harness remains available for an authorized working local server.

The first offline accessibility run found missing document titles in the generated preview wrapper; the wrapper was fixed and the offline scan passed on rerun. This was a preview artifact issue; application metadata is separately generated by Next.

## Evidence and reproduction

Key evidence: `verification/seo-2026-12-15/built-html-verification.json`, `offline-browser/results.json`, the `offline-browser/gallery.html` screenshot gallery, public `baseline.json`/`summary.json`, registry/competitor observations, `npm-audit-production.json`, and private draft previews under `verification/offline-blog-previews/`.

Run `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` with the canonical site URL configured, then `node scripts/verify-built-seo.mjs`. Pricing/request/profile tests use the existing `verify-*.mjs` scripts plus `verify-package-pricing.mjs`. CMS and sitemap provider tests require `node --conditions=react-server scripts/verify-cms-provider.mjs` and `verify-sitemap-publication.mjs`. Offline rendering uses `render-offline-blog-previews.mjs` and `verify-offline-blog-browser.cjs` with the already installed optional browser tools.

Account indexing exports, actual crawlers/WAF logs, backlinks, private analytics, real AI-product recommendation experiments, attributable new case studies, editorial approval, field Core Web Vitals and final release authorization remain outstanding. No success was inferred from missing data, sitemap inclusion or HTTP 200. Nothing was committed, pushed or deployed; no customer email or external content publication occurred.

Latest revised-draft saved-file browser result:36 screenshots (18 EN/KO pages ?1440/390px), no overflow/broken images and no recorded axe violations in the four targeted mobile pages. Results timestamp: 2026-12-15T11:25:08.093Z. This remains offline layout/accessibility evidence, not HTTP/hydration acceptance.

Visual inspection caught Windows shell code-page replacement in newly added Korean fields; those fields were restored from UTF-8 source. A new Hangul/replacement-run regression assertion passes for every Korean keyword/section. Workflow, handler, store and sitemap tests were repeated after that correction. Original Korean copy and draft privacy were preserved.

After the Korean encoding correction, the36 saved-file screenshots were regenerated and passed again at 2026-12-15T11:27:33.780Z. The mobile Korean booking-guide screenshot was visually inspected; its added section now displays intact Hangul.

Final release-readiness batch: release-readiness-build.log records successful optimized compilation/TypeScript. Zero-warning lint and affected regression tests passed; new7/30 import tests verify atomic duplicate rejection, forged approval stripping, daily scheduling and modern/legacy key headers. Direct handler tests additionally cover protected30-record import and unchanged storage after a rejected batch. All eight articles validate genuine source references, nonempty approved engineer links and matching service scope. Sixteen private review pages now include visible SEO metadata/keywords. The versioned baseline matches the retained schema; read-only SQL security assertions are prepared, not executed. The guarded live harness records NOT RUN because development credentials are absent; no network calls or SQL writes were performed. The updated loopback HTTP harness captures runtime/hydration errors but has not been executed against a new permitted server. See final-deployment-readiness-report.md.

Final prepared-article review screenshots regenerated at 2026-12-15T11:58:10.913Z:36 saved-file checks pass, including the added SEO review panels; earlier evidence retained. Latest structured evidence: verification/seo-2026-12-15/final-release-readiness.json. The final lint rerun also passed. No live/HTTP/SQL result was substituted for its pending status.
