# December 2026 technical SEO audit

Audit date: 7 December 2026. Canonical origin: https://onsiteitdesk.com. Repository: Malang43/korea-it-services-website, main. Baseline production commit `7ebf77e31bf11f90ee9c9a3243c0cbfc49685077`. Earlier historical audit text is retained below.

## Findings and changes

| Area | Baseline evidence | Result |
|---|---|---|
| Route inventory | 74 existing EN/KO routes | Preserved all 74; added six translated routes for three new pages |
| HTTP and HTML | Existing routes returned 200; 74 unique titles | Initial new-build crawl: 80 HTTP 200, one H1 each, unique titles |
| Stale content | Disabled-delivery wording on pricing/contact, also in shared FAQ | Active presentation copy corrected; email integration untouched |
| Publication | Hardcoded publicIndexing=false | Explicit production-only approvals; new SEARCH_LAUNCH_APPROVED defaults off |
| Canonicals and languages | Shared metadata already emitted counterpart links | Self-canonical EN/KO routes retained; x-default English |
| Breadcrumbs | Old work/ parent detection | Correct services/projects/industries/insights parent hierarchy |
| Schema | Organization/WebSite/WebPage/Service | Added ContactPoint, Article, CollectionPage and Korean alternate name |
| Privacy/private routes | Global noindex only | Permanent noindex headers for API, verification, privacy and contact paths; legal draft/duplicate pages excluded from future sitemap |
| Sitemap | Empty while locked | Remains empty; approval yields 76 eligible canonical routes, no fabricated modification dates |
| robots.txt | Ordinary crawlers allowed to read noindex | Retained search access; GPTBot training explicitly disallowed; no sitemap advertisement while locked |
| Broken links / alt | Initial new-build server HTML audit | No broken internal content links or missing img alt attributes |
| Duplicate metadata | No baseline title duplication | No duplicate titles in 80-page initial new-build audit |

## Branding and cache investigation

All 74 baseline production pages were checked for title, description, H1 and raw HTML schema. The public homepage was separately requested with ordinary browser, Googlebot, bingbot, Yeti and OAI-SearchBot user-agent strings. All five returned 200, the same current baseline commit, the same ETag, noindex headers and no Koreatech Services string. Age headers showed the shared current cached response. These spoofed headers test response consistency, not actual verified crawler identity. The previously reported old branding could not be reproduced. A stale external snapshot is plausible, but historical CDN corruption versus external cache cannot be proven without the old response, timestamp and request headers. No current production inconsistency was observed and no unsupported cache-root-cause claim is made.

## Rendering, architecture and depth

The site remains statically rendered using the existing bilingual catch-all route registry. Essential headings, descriptions, internal anchors and JSON-LD appear without JavaScript. New guide pages are reachable from Insights; regional coverage is linked in the footer. Existing services, industries and project pages remain linked through their hubs. The raw HTML link graph has no unknown internal content targets. Core service/industry/project hubs are one click from global navigation; their details are at most two clicks from home; new guides are reachable through the footer Insights link and hub. No orphan content page was found in this registered-route graph. External links, telephone/mail actions and unapproved remote resources are not treated as internal page targets.

Existing permanent legacy redirects remain unchanged. Global 404 handling remains noindex. Personalized submission state stays in the current client flow, not a new crawlable confirmation URL. No database, analytics script or additional client dependency was introduced. Optional search ownership tokens are public verification values, not API credentials.

## Performance methodology and limits

Lighthouse was installed outside the repository and run against the local optimized production server with mobile and desktop simulation. These laboratory samples are environment-sensitive and are not real-user field measurements. INP is not established by a navigation audit; no CrUX/Search Console field dataset or percentile was available. Do not equate TBT with measured field INP. The first homepage runs measured mobile LCP 1.094 s, CLS 0, TBT 4282 ms, score 69; desktop LCP 0.582 s, CLS 0.000034, TBT 506 ms, score 77. Transfer was approximately 329 kB. Blocking time needs attention; these numbers do not establish a good Core Web Vitals pass.

Diagnostics identified style/layout, unattributed work and shared runtime evaluation among the largest main-thread categories. This is not proof of one specific component defect. The SEO release adds server-rendered text and no new client library or third-party network service. Local font delivery, complete Korean fallback, WebP optimization, image sizing and existing cache policies are preserved. Scope protects working maps, photographs, forms and animation rather than removing them to inflate a score. Final audit results and remaining performance limits are recorded below.

## Initial new-build route evidence

| Route | HTTP | H1 count | JSON-LD blocks | Robots |
|---|---:|---:|---:|---|
| /book-engineer/ | 200 | 1 | 1 | noindex, follow |
| /get-quotation/ | 200 | 1 | 1 | noindex, follow |
| /pricing/ | 200 | 1 | 1 | noindex, follow |
| / | 200 | 1 | 1 | noindex, follow |
| /services/ | 200 | 1 | 1 | noindex, follow |
| /industries/ | 200 | 1 | 1 | noindex, follow |
| /projects/ | 200 | 1 | 1 | noindex, follow |
| /technology-expertise/ | 200 | 1 | 1 | noindex, follow |
| /about/ | 200 | 1 | 1 | noindex, follow |
| /insights/ | 200 | 1 | 1 | noindex, follow |
| /insights/onsite-project-checklist/ | 200 | 1 | 1 | noindex, follow |
| /insights/network-change-readiness/ | 200 | 1 | 1 | noindex, follow |
| /contact/ | 200 | 1 | 1 | noindex, follow |
| /privacy/ | 200 | 1 | 1 | noindex, follow |
| /capability-statement/ | 200 | 1 | 1 | noindex, follow |
| /service-areas/ | 200 | 1 | 1 | noindex, follow |
| /insights/smart-hands-vs-remote-hands/ | 200 | 1 | 1 | noindex, follow |
| /insights/rack-and-stack-readiness/ | 200 | 1 | 1 | noindex, follow |
| /services/onsite-it-field-engineering/ | 200 | 1 | 1 | noindex, follow |
| /services/network-infrastructure/ | 200 | 1 | 1 | noindex, follow |
| /services/server-data-center/ | 200 | 1 | 1 | noindex, follow |
| /services/remote-smart-hands/ | 200 | 1 | 1 | noindex, follow |
| /services/desktop-euc-support/ | 200 | 1 | 1 | noindex, follow |
| /services/microsoft-endpoint-support/ | 200 | 1 | 1 | noindex, follow |
| /services/it-asset-lifecycle/ | 200 | 1 | 1 | noindex, follow |
| /services/structured-cabling-migration/ | 200 | 1 | 1 | noindex, follow |
| /services/av-workplace-technology/ | 200 | 1 | 1 | noindex, follow |
| /projects/enterprise-network-deployment/ | 200 | 1 | 1 | noindex, follow |
| /projects/network-migration-rollback/ | 200 | 1 | 1 | noindex, follow |
| /projects/enterprise-endpoint-support/ | 200 | 1 | 1 | noindex, follow |
| /projects/workplace-it-deployment/ | 200 | 1 | 1 | noindex, follow |
| /projects/hardware-maintenance/ | 200 | 1 | 1 | noindex, follow |
| /projects/it-asset-management/ | 200 | 1 | 1 | noindex, follow |
| /projects/enterprise-printer-support/ | 200 | 1 | 1 | noindex, follow |
| /projects/remote-engineering-assistance/ | 200 | 1 | 1 | noindex, follow |
| /industries/international-it-vendors/ | 200 | 1 | 1 | noindex, follow |
| /industries/managed-service-providers/ | 200 | 1 | 1 | noindex, follow |
| /industries/enterprise-organizations/ | 200 | 1 | 1 | noindex, follow |
| /industries/data-center-operators/ | 200 | 1 | 1 | noindex, follow |
| /industries/system-integrators/ | 200 | 1 | 1 | noindex, follow |
| /ko/book-engineer/ | 200 | 1 | 1 | noindex, follow |
| /ko/get-quotation/ | 200 | 1 | 1 | noindex, follow |
| /ko/pricing/ | 200 | 1 | 1 | noindex, follow |
| /ko/ | 200 | 1 | 1 | noindex, follow |
| /ko/services/ | 200 | 1 | 1 | noindex, follow |
| /ko/industries/ | 200 | 1 | 1 | noindex, follow |
| /ko/projects/ | 200 | 1 | 1 | noindex, follow |
| /ko/technology-expertise/ | 200 | 1 | 1 | noindex, follow |
| /ko/about/ | 200 | 1 | 1 | noindex, follow |
| /ko/insights/ | 200 | 1 | 1 | noindex, follow |
| /ko/insights/onsite-project-checklist/ | 200 | 1 | 1 | noindex, follow |
| /ko/insights/network-change-readiness/ | 200 | 1 | 1 | noindex, follow |
| /ko/contact/ | 200 | 1 | 1 | noindex, follow |
| /ko/privacy/ | 200 | 1 | 1 | noindex, follow |
| /ko/capability-statement/ | 200 | 1 | 1 | noindex, follow |
| /ko/service-areas/ | 200 | 1 | 1 | noindex, follow |
| /ko/insights/smart-hands-vs-remote-hands/ | 200 | 1 | 1 | noindex, follow |
| /ko/insights/rack-and-stack-readiness/ | 200 | 1 | 1 | noindex, follow |
| /ko/services/onsite-it-field-engineering/ | 200 | 1 | 1 | noindex, follow |
| /ko/services/network-infrastructure/ | 200 | 1 | 1 | noindex, follow |
| /ko/services/server-data-center/ | 200 | 1 | 1 | noindex, follow |
| /ko/services/remote-smart-hands/ | 200 | 1 | 1 | noindex, follow |
| /ko/services/desktop-euc-support/ | 200 | 1 | 1 | noindex, follow |
| /ko/services/microsoft-endpoint-support/ | 200 | 1 | 1 | noindex, follow |
| /ko/services/it-asset-lifecycle/ | 200 | 1 | 1 | noindex, follow |
| /ko/services/structured-cabling-migration/ | 200 | 1 | 1 | noindex, follow |
| /ko/services/av-workplace-technology/ | 200 | 1 | 1 | noindex, follow |
| /ko/projects/enterprise-network-deployment/ | 200 | 1 | 1 | noindex, follow |
| /ko/projects/network-migration-rollback/ | 200 | 1 | 1 | noindex, follow |
| /ko/projects/enterprise-endpoint-support/ | 200 | 1 | 1 | noindex, follow |
| /ko/projects/workplace-it-deployment/ | 200 | 1 | 1 | noindex, follow |
| /ko/projects/hardware-maintenance/ | 200 | 1 | 1 | noindex, follow |
| /ko/projects/it-asset-management/ | 200 | 1 | 1 | noindex, follow |
| /ko/projects/enterprise-printer-support/ | 200 | 1 | 1 | noindex, follow |
| /ko/projects/remote-engineering-assistance/ | 200 | 1 | 1 | noindex, follow |
| /ko/industries/international-it-vendors/ | 200 | 1 | 1 | noindex, follow |
| /ko/industries/managed-service-providers/ | 200 | 1 | 1 | noindex, follow |
| /ko/industries/enterprise-organizations/ | 200 | 1 | 1 | noindex, follow |
| /ko/industries/data-center-operators/ | 200 | 1 | 1 | noindex, follow |
| /ko/industries/system-integrators/ | 200 | 1 | 1 | noindex, follow |

## Final validation and production release

Local validation passed: lint, TypeScript, optimized build (165 generated artifacts), pricing arithmetic/publication gates, mocked email validation/delivery/failure tests, 80 rendered routes, representative responsive layouts with no horizontal overflow, mocked booking/quotation UI success and failure flows, and existing Axe checks on five representative routes with zero violations. All email requests in UI regression tests were intercepted; no real email was sent. Protected delivery, API, template and pricing-calculation source files have no diff. The six new translated routes also passed mobile overflow and Axe checks with zero violations. Visual review caught and corrected the quotation button contrast on light sections.

The final measured homepage lab runs on the optimized build returned mobile score 68, LCP 1.110 s, TBT 5415 ms, CLS 0; desktop score 69, LCP 0.868 s, TBT 602 ms, CLS 0.000034. Approximate transfer was 329 kB, of which 174 kB was script transfer; no third-party requests were observed. Browser regression activity overlapped these measurements, so these are diagnostic environment-limited samples, not an isolated benchmark or a production performance guarantee. Blocking time remains a known issue requiring a separately profiled performance pass; no claim of good field INP or a Core Web Vitals pass is made.

Production verification follows the single authorized push. Account-only search metrics, ownership confirmation and explicit indexing approval remain owner actions.

---

## Historical audit (prior implementation)

# Technical SEO audit — Stage 6

Scope: 30 English/Korean HTML routes, local production build, 27 November 2026. This is a technical preparation audit, not authorization to publish. See `page-seo-inventory.csv`, `keyword-map.csv` and machine-readable evidence in `verification/stage-6/`.

## Implemented

- One allowlist supplies 15 page pairs. Each page has server-rendered content, one meaningful H1, page-specific title/description, canonical, Open Graph and Twitter card. English search summaries are now concise instead of reusing long hero paragraphs. Three case-study search titles are shorter; visible headings remain unchanged.
- Canonical and social URLs resolve against `NEXT_PUBLIC_SITE_URL`. Each locale canonicalizes to itself; reciprocal en/ko and English x-default alternatives remain page-specific. Neither locale canonicalizes wholesale to the other. HTML language is en or ko. No automatic browser-language redirect is introduced.
- Shared entity graph supplies Organization, bilingual WebSite, localized WebPage/AboutPage/ContactPage and BreadcrumbList. Actual service pages additionally reference Service with a stable ID/provider. All relationships use the configured origin. No LocalBusiness, Review, AggregateRating or unverified address/credentials are added.
- A custom bilingual global 404 handles unmatched routes in the existing multiple-root-layout architecture. The installed Next guide requires the experimental `globalNotFound` flag for this convention. Actual status, noindex and navigation are tested; retest this experimental convention when upgrading Next.
- Existing trailingSlash redirects use 308. There are no invented legacy-URL redirects or blanket redirects hiding missing pages.
- Sitemap generation includes all 30 eligible page URLs with en/ko/x-default alternatives **only after publication approval**. No invented lastModified dates, priorities or change frequencies. API, social-image endpoints and verification files are not sitemap pages.

## Deliberate indexing policy

`src/lib/indexing.ts` is shared by metadata, sitemap and response headers. Public indexing requires all of:

1. A production build (`NODE_ENV=production`).
2. Neither Vercel preview nor development environment.
3. `SEARCH_INDEXING_APPROVED=true`.
4. `CONTENT_PUBLICATION_APPROVED=true`.
5. An explicit valid HTTPS origin in `NEXT_PUBLIC_SITE_URL`, without credentials, path, query, fragment or loopback hostname.

Both approval flags remain false/unset. Current HTML and response headers retain noindex/follow. Current sitemap is intentionally empty and robots omits its discovery directive. Crawling remains allowed so compliant engines can read noindex; robots disallows API and verification paths. This is not access control: use Vercel deployment protection for private drafts.

The same production gate applies outside Vercel. Changing origin/approval variables requires rebuilding; do not reuse a preview build as an indexable production artifact. Synthetic tests exercise the approved branch without serving an indexable site. The fixture origin is deliberately `example.invalid` and must never be deployed.

## Content and linking review

Existing visible section order, service terminology, FAQs, tables and context links remain intact. The service overview owns broad field-support queries; office retainers, GPU deployment, retirement and vendor coordination have separate intent. Work detail pages target individual project topics rather than competing as broad service landing pages. Each page has incoming internal links; equivalent-language links add discovery but do not replace contextual service/case links.

Recurring navigation, scope caveats and footer copy are expected template duplication. English/Korean equivalents are translations with reciprocal alternatives, not duplicate pages to collapse. Case narratives remain attributed to the reference and pending publication permission; these must not be marketed as verified company evidence. Privacy and capability documents remain explicit drafts. Do not add FAQ schema merely because a list of questions exists; no rich-result entitlement is claimed.

## Remaining launch blockers

The default canonical origin remains localhost:3000, intentionally different from the test server on 3001. An owner-approved live Vercel domain is required before deployment; the reference domain must not be substituted. Authorized project imagery, logo/favicon, QR and PDFs are missing. Existing image placeholders communicate that fact and are not counted as genuine project evidence. Static Korean social art must be regenerated if the company branding changes. Business identity, coverage/commitments, case rights and legal policy need approval. Review final metadata against approved facts before enabling either indexing flag.

Automated checks establish local syntax, reciprocal links, response behavior and graph relationships; they do not establish search-engine canonical selection, indexing, rich results or rankings. Those require a live approved deployment and owner accounts.
