**Current authorization:** The owner approved all completed development, design and revised articles, production configuration, CMS import/approval/scheduling, one Git commit/push and one consolidated deployment on 17 December 2026. The final approved cadence is Tuesday/Friday 09:00 Asia/Seoul. No further general approval is required. See [production release status](authorized-production-release-status.md) for the remaining Netlify access dependency and actual execution status.

# Approved blog publishing strategy and consolidated release

17 December 2026, Asia/Karachi. The owner approved the publishing cadence and sequence. Final visual/editorial approval and consolidated production release authorization have been received. Production deployment awaits authenticated Netlify credit/configuration checks.

## Local review and complete calendar

- [Local website](http://127.0.0.1:3103/), [Korean website](http://127.0.0.1:3103/ko/).
- [Protected live blog review](http://127.0.0.1:3103/admin/blog/review/): sign in through `/admin/blog/` with the existing owner administrator key.
- [All 60 English/Korean article previews](verification/offline-blog-previews/gallery.html).
- [Complete dated planning calendar, 15 weeks](provisional-15-week-editorial-calendar.md), [bilingual CSV](provisional-15-week-editorial-calendar.csv).
- [Actual release calendar](revised-blog-editorial-calendar.csv): sequence complete; actual dates await successful deployment.
- [Editorial, design, licensing and screenshot report](final-blog-editorial-design-refinement-report.md).

The dated planning calendar runs **18 December 2026–30 March 2027**, assuming production deployment succeeds after 17 December at 09:00 KST and before 18 December at 09:00 KST. These are planning dates, not an approved launch date or live CMS schedules. The actual deployment timestamp does not exist yet; it cannot honestly be used to produce a final dated production calendar before deployment.

## Approved cadence and priorities

Publish Tuesday and Friday at **09:00 Asia/Seoul**, equivalent to 00:00 UTC and 05:00 Asia/Karachi. Each record contains the paired English and Korean versions, which become eligible together. Thirty records provide sixty localized articles across fifteen two-slot editorial weeks.

The first slot is the first Tuesday/Friday 09:00 KST strictly after successful production deployment. A successful deployment before 09:00 on one of those days may use that day's slot. Deployment at or after 09:00 uses the next eligible day. A Friday start produces partial calendar weeks at the beginning and end; it still uses thirty ordered slots. The generator handles month/year transitions and explicit time zones.

The first article introduces Onsite IT Desk, mission, engineering capabilities, services, nationwide request coverage, confirmed language capabilities, transparent pricing, emergency request channels and booking. The second is the engineer booking guide. The next eight cover, in order:

1. Smart Hands and Remote Hands.
2. Rack and Stack.
3. Data Center and Server Support.
4. Network Infrastructure.
5. Desktop and EUC Support.
6. AV and Workplace Technology.
7. IT Asset Decommissioning.
8. IT Equipment Supply and Fiber Optics.

The remaining twenty articles follow the agreed specialist and customer-guide sequence in the calendar. All sixty versions retain their reviewed practical workflows, FAQs, internal links, keyword research and professional photographs. Existing engineering photographs retain privacy redactions; stock photographs are labelled illustrative. No customer experience, technical qualification, author credential or performance claim has been invented. [Keyword worksheet](blog-editorial-keyword-worksheet.csv), [quality review](blog-article-quality-review.csv), [roadmap reconciliation](blog-roadmap-topic-reconciliation.csv) and [photo permissions](blog-image-source-and-license-inventory.csv) remain part of editorial approval.

## Automatic publication through the existing architecture

The application makes an article publicly eligible when its approval identity/digest is intact, both translations are complete, its publication state is scheduled and its timestamp is due. This is request-driven publication: it does not need a cron job that changes thirty database statuses. The article becomes available from 09:00; the first visitor or crawler request after that time receives it. It does not require a new deployment for each article.

Dynamic blog listings, article pages, RSS feeds, related-resource sections and sitemap read current eligibility. Supabase reads use `cache: 'no-store'`; React request-scoped memoization shares metadata/page/related reads within a render without retaining results across requests. English/Korean URLs use the same eligible record. Future and unapproved article URLs return 404. Their sharing cards also remain inaccessible through the guarded sharing-image endpoint. Inline links to later articles activate only when those destinations are public.

RSS responses are uncached. Sitemap output includes only eligible bilingual article URLs when the approved indexing gates are enabled. The local build keeps those indexing gates closed. Edits invalidate prior approval; withdrawal is effective on subsequent public requests. No per-article deploy hook, paid scheduler, recurring ChatGPT task or additional platform was activated.

Netlify's [Next.js integration](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) supports the server-rendered application through its framework adapter. Actual account configuration and production cache behavior must still be accepted on the approved release. The implementation was checked against the installed Next.js 16.4.6 documentation, including request-scoped caching and dynamic route behavior.

## Configuration staged for the one approved release

Before the single production build, inspect the existing Netlify project and configure the existing project rather than creating another site. The intended values are:

| Setting | Required release state |
| --- | --- |
| `CMS_PROVIDER` | `supabase` |
| `CMS_ENVIRONMENT` | `production` |
| `SUPABASE_URL`, server secret | Existing owner-designated production CMS; server-side only |
| `BLOG_PUBLICATION_APPROVED` | `true` only as part of the final authorized release |
| `NEXT_PUBLIC_SITE_URL` | `https://onsiteitdesk.com` |
| `SEARCH_LAUNCH_APPROVED`, `SEARCH_INDEXING_APPROVED`, `CONTENT_PUBLICATION_APPROVED` | `true` only when final indexing/content release is approved, available at build and runtime |
| `BLOG_ADMIN_ENABLED`, `BLOG_ADMIN_SECRET`, `BLOG_ADMIN_NAME`, `BLOG_ADMIN_ORIGIN` | Authorized administrator, strong existing secret and exact HTTPS origin; never public variables |
| `BLOG_DRAFT_REVIEW_ENABLED` | Disabled in production; prepared-draft routes are local-only regardless |
| Netlify production context | Netlify supplies `NETLIFY=true`/`CONTEXT=production` for the build; never simulate the accepted production build locally |

The build derives `CMS_PRODUCTION_BUILD` and the indexing decision. Required build flags must be set before the one deployment, avoiding a second deployment merely to fix an indexing gate. Keep unrelated contact-delivery approvals and business safeguards at their separately authorized states.

The production CMS remains unchanged at revision 27 with thirty original drafts, zero approvals and zero schedules. Its production-target guard prohibits local development writes. The revised [draft package](30-bilingual-articles.json) is ready for the accepted production administrator's draft-revision action; it has not already been imported. The action replaces matching draft identities atomically and cannot approve or schedule them. The scheduler now defaults to Tuesday/Friday even for legacy stored settings without weekdays; it no longer falls back to daily publication.

Netlify is not connected in the available tools, and no Netlify CLI credentials were found. Authenticated environment, account/credit and deployment checks therefore remain pending access. No private hosting settings or available credit balance are asserted.

## One consolidated release after final approval

1. Record final visual/editorial approval, inspect the complete working diff, preserve private files and confirm the existing production site, repository integration and remaining hosting credits. Review content/indexing flags before the build. Repository: `Malang43/korea-it-services-website`.
2. Make one consolidated Git commit and push. Use the existing Git-triggered Netlify production deployment; do not also trigger a manual deployment. If the project is not configured for Git deployment, choose one authorized deployment path rather than running both.
3. Wait for the deployment to become successfully published. Record its deployment ID, commit SHA, successful publication timestamp and rollback predecessor. Do not anchor the calendar to approval time, commit time or a build that fails.
4. Generate the definitive dated calendar with `node scripts/prepare-twice-weekly-calendar.mjs <successful-deployment-ISO-instant>`. It performs no CMS writes. If its first slot has elapsed before CMS activation, stop and resolve that timing explicitly; do not silently backdate publication.
5. Through the accepted production CMS, apply the reviewed draft-only package, verify all thirty identities and both translations, save the approved Tuesday/Friday 09:00 KST defaults, and approve/schedule only the content covered by the owner's final editorial approval. Confirm the company introduction is first. Preserve revision/CAS and approval-digest checks.
6. Verify live branding, navigation, profiles, booking/quotation controls, footer, WhatsApp and emergency contact links, desktop/mobile layouts, security headers and public metadata. Check production CMS permissions and approved/due visibility, sitemap, RSS, EN/KO alternates, social cards and indexing configuration. Before the first due time, confirm future URLs return 404 and do not appear in feeds/sitemap.
7. At the first actual publication boundary, verify both introduction URLs become available and appear in listing, RSS and sitemap using the same deployment ID. Check a later article remains private and inspect runtime errors/usage. If this future boundary has not occurred during release acceptance, report it as pending and complete the check when due; do not substitute a synthetic test for live acceptance.

Subsequent scheduled articles use that same build. Monitor runtime/database usage instead of deploying for each slot. One shared bilingual record, optimized photographs, guarded prebuilt sharing images and request-scoped deduplication reduce avoidable work. No usage forecast or remaining credit amount is invented.

## Verification evidence

The current candidate passes production build/TypeScript compilation and schedule tests for all thirty records. The schedule tests cover Tuesday/Friday, exact 09:00 boundaries, same-day deployment, year transitions, legacy defaults, paired visibility, approval invalidation and due/future bilingual sitemap inclusion.

A real isolated loopback HTTP test crossed a synthetic publication timestamp on the same production build: both language URLs changed from 404 to 200; listing and RSS updated; future/unapproved records remained 404; withdrawal removed the article without rebuilding. It used synthetic fixture records, restored the original local fixture byte-for-byte and made no real CMS writes or approvals. [Runtime boundary evidence](verification/publishing-strategy/scheduled-http-tests.json), [calendar/sitemap tests](verification/publishing-strategy/calendar-tests.json).

Final browser, accessibility, security, CMS-read, metadata/schema, private-sharing-image and existing business-function regressions are recorded in the release evidence. Local verification does not establish live Netlify configuration, credits, CDN behavior or the future introduction publication boundary. No Git commit, push, production deployment, real email, article approval or live schedule mutation has occurred during preparation.

Final results for this candidate:

| Check | Result |
| --- | --- |
| Production build and TypeScript | Passed |
| Lint | Passed |
| Website browser regressions | 424 viewport checks passed; both localized menu, support, WhatsApp and confirmed profile-order/language interactions passed |
| Blog browser and accessibility | 136 viewport checks, 20 WCAG A/AA automated scans and nine additional interaction checks passed |
| Public-page SEO | 106 HTTP pages passed unique metadata, canonical/hreflang, H1, social metadata, valid JSON-LD and pending-release noindex checks |
| CMS schedule | Thirty paired records passed Tuesday/Friday scheduling, legacy-default correction, exact due boundaries, approval invalidation and sitemap eligibility |
| Timed runtime publication | Same build: both locales 404 before due, 200 when due; listing/RSS updated; future/draft protection and withdrawal passed |
| Sharing cards | Sixty real HTTP privacy checks passed; eligible/withdrawn synthetic delivery and image dimensions passed |
| Security | Sensitive local paths inaccessible; management authentication/CSRF, cookie flags, security headers and client-bundle secret scan passed |
| Existing business functions | Approved pricing, engineer profiles and mocked request/dual-email validation passed; no real email sent |
| Real production CMS, read-only | Revision 27 unchanged; thirty paired drafts; empty approved-delivery projection; anonymous table/RPC access denied in both checks |
| Function packaging | All 24 server traces exclude local verification files, environment files and unapproved draft bodies; sixty required guarded image assets retained |

Evidence: [website browser](verification/consolidated/runtime.json), [blog browser](verification/blog-refinement/browser/results.json), [interactions](verification/blog-refinement/browser/interactions.json), [HTTP SEO](verification/publishing-strategy/seo-http-tests.json), [security](verification/publishing-strategy/security-tests.json), [read-only CMS permissions](verification/publishing-strategy/production-cms-readonly.json), [packaging and artifact hashes](verification/blog-refinement/final-evidence.json).
