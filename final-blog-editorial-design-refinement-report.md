**Current authorization:** The owner approved all completed development, design and revised articles, production configuration, CMS import/approval/scheduling, one Git commit/push and one consolidated deployment on 17 December 2026. The final approved cadence is Tuesday/Friday 09:00 Asia/Seoul. No further general approval is required. See [production release status](authorized-production-release-status.md) for the remaining Netlify access dependency and actual execution status.

Schedule update: the owner approved Tuesday and Friday, 09:00 Asia/Seoul. The current release plan is [final-blog-publishing-strategy.md](final-blog-publishing-strategy.md). The [complete dated planning calendar](provisional-15-week-editorial-calendar.md) is provisional until successful production deployment; the actual calendar will be rebased from that deployment instant.

# Final blog editorial and design review

17 December 2026. Prepared locally in the existing website. Launch date is not approved. No commit, push, deployment, article approval, live content import or publication occurred.

## Review the result

- [English and Korean preview gallery](verification/offline-blog-previews/gallery.html): 60 article previews and two resource-center previews. Local static review copies; interactive behavior is verified on the local server.
- [Authenticated local review](http://127.0.0.1:3103/admin/blog/review/): sign in through `/admin/blog/` using the existing owner administrator key. Preview routes require a session and the explicit local review flag; they are unavailable on Netlify or Vercel.
- [English listing, desktop](verification/blog-refinement/browser/listing-en-1440.png), [mobile first screen](verification/blog-refinement/browser/listing-en-mobile-fold.png).
- [Korean listing, desktop](verification/blog-refinement/browser/listing-ko-1440.png), [mobile first screen](verification/blog-refinement/browser/listing-ko-mobile-fold.png).
- [English rack installation article](verification/blog-refinement/browser/article-4-en-1440.png), [Korean rack installation article](verification/blog-refinement/browser/article-4-ko-1440.png).
- [English introduction on mobile](verification/blog-refinement/browser/introduction-en-mobile-fold.png), [Korean introduction on mobile](verification/blog-refinement/browser/introduction-ko-mobile-fold.png).

## Editorial package

All 30 original draft identities were retained and all 60 EN/KO article bodies rewritten. The sequence starts with the company introduction, then booking, then Smart Hands/Remote Hands, rack and stack, server/data-center support, network infrastructure, desktop/EUC, AV/workplace, asset retirement, and equipment/fiber supply. Subsequent articles address distinct technical tasks, project planning, customer buying decisions, MSP outsourcing and emergency escalation.

The technical guides cover requirements, tools, authorization, preparation, execution, exceptions, validation and handover, with pricing and booking context. Their structures vary by task. Checklists, numbered procedures, five technical comparison tables and FAQ subheadings render as semantic content. No customer identities, completed assignments, credentials, certifications, author biographies or performance statistics were invented. Existing genuine engineering photographs retain their privacy redactions. The author is the Onsite IT Desk editorial team, without fabricated individual credentials.

Company information uses the published services, approved hourly rates and confirmed engineer language facts. Emergency wording distinguishes 24/7 request channels from confirmed dispatch and response commitments. Rates, travel authorization and cost examples preserve the existing pricing safeguards. Korean versions are localized drafts prepared for owner editorial approval; no independent native-speaker certification is claimed.

Deliverables:

| File | Contents |
| --- | --- |
| [Revised calendar](revised-blog-editorial-calendar.csv) | All 30 ordered slots, 15 publication weeks, paired EN/KO; actual dates pending |
| [Keyword worksheet](blog-editorial-keyword-worksheet.csv) | 60 language rows: title, primary/secondary keywords, intent, audience, service links and status |
| [Quality review](blog-article-quality-review.csv) | Article-level word/character counts, section counts, featured image and approval status |
| [Topic reconciliation](blog-roadmap-topic-reconciliation.csv) | 30 retained blog identities and distinctions from existing commercial and informational destinations |
| [100-URL review](blog-100-url-roadmap-review.csv) | Every existing roadmap destination reviewed against the revised article set |
| [Image inventory](blog-image-source-and-license-inventory.csv) | Source, credit, permission/license, bilingual captions, source hashes and optimized file sizes |
| [Draft revision package](30-bilingual-articles.json) | All 30 paired drafts; no approval fields or publication dates |

Keyword research is qualitative: customer task vocabulary, local/international variants, Korean equivalents, first-party technical terminology and the existing roadmap. No search-volume or ranking estimates are invented. Commercial intent remains on the service pages. Existing short Insights checklists and definitions retain their destinations; the new guides cover complete execution workflows or decision authority. Roadmap row 91 now targets the MSP supplier guide, while the retained former global-MSP draft identity covers emergency escalation. No extra competing public URLs were created.

## Design and photographs

The original resource-center design uses the approved white/silver palette, charcoal headings, corporate blue, restrained borders, a company introduction feature, image cards, localized categories, full-text search, category filtering and accessible pagination. Article templates include breadcrumbs, editorial-team information, real publication/updated dates when applicable, calculated reading time, featured photographs, a clickable table of contents, related services and articles, references and booking/quotation actions. Drafts are labelled unpublished rather than given fabricated dates.

Desktop article body text is 18px, mobile 17px, with an approximately 820px reading column. Tables scroll within keyboard-focusable labelled regions. All tested pages fit the viewport. Inline links to a later article remain readable text until that destination is publicly eligible; they activate automatically on subsequent requests after publication.

Ten photographs support the collection: six existing owner-supplied photographs and four stock photographs from Pexels/Unsplash. Each has optimized 640px and 1200px WebP copies, captions, credits and localized alt text. Six service guides have an additional inline photograph. Sixty 1200×630 localized social cards use the new official logo and relevant licensed photographs. They are server-only files in `content/blog-social/`; `/blog-share-image/{locale}/{slug}/` delivers a card only when the matching article is publicly eligible, with uncached responses so withdrawal takes effect. Unapproved titles are not exposed through public static sharing cards. Stock photographs are identified as illustrative and are not presented as company projects. No generated photographs were needed.

Actual desktop/mobile reference pages were inspected and captured privately in `verification/blog-refinement/research/`:

- [Park Place decommissioning](https://www.parkplacetechnologies.com/blog/data-center-decommissioning-process-checklist/) and [maintenance checklist](https://www.parkplacetechnologies.com/blog/third-party-maintenance-checklist/): long-form organization, heading hierarchy, navigation and related technical material.
- [Cloudflare listing](https://blog.cloudflare.com/) and [technical article](https://blog.cloudflare.com/scaling-artifacts-to-40-million-repos/): categories, summaries, author/date treatment and clear technical hierarchy.
- [Field Nation resource center](https://fieldnation.com/resource-library) and [MSP article](https://fieldnation.com/resources/three-tech-shifts-msp): search/filter organization, photographic cards, article spacing and related resources.
- [Feedspot guide](https://www.feedspot.com/blog/feedspot-content-reader-guide/) and [reader pricing](https://www.feedspot.com/reader/pricing): attempted actual desktop/mobile inspection; rendered access was blocked by its security challenge. The restriction is recorded, not reported as a successful design inspection. No account, subscription or payment was created. Feedspot remains an optional future discovery/monitoring source.

No reference interface or article text was copied. Content and image decisions follow [Google helpful-content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), the [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [Google Images guidance](https://developers.google.com/search/docs/appearance/google-images). Stock permissions are recorded against the [Pexels license](https://www.pexels.com/license/) and [Unsplash license](https://unsplash.com/license).

## CMS, SEO and publication

Supabase was inspected read-only: revision 27, 30 drafts, 60 versions, zero approvals, zero scheduled articles. The existing database is explicitly designated as the initial production target. Its write protection prohibits local/development updates, so this work does **not** claim that the rewritten content has already replaced its original drafts. The complete reviewed package is staged locally, and the CMS now has an atomic draft-revision action that replaces matching draft identities, clears approval, rejects approved records and duplicate identities, and preserves optimistic revision checks and the production-target guard. It was verified in memory; it was not applied to Supabase.

The revised CMS scheduling controls default to Tuesday and Friday, 09:00 Asia/Seoul (00:00 UTC; 05:00 Asia/Karachi), with both translations in one article record. The calendar contains the full sequence but deliberately no actual dates because the owner confirmed launch is unapproved. Once an approved launch instant exists, `node scripts/prepare-twice-weekly-calendar.mjs <approved-ISO-instant>` calculates the first eligible Tuesday/Friday strictly after that instant and the following slots. This command prepares files only; it never approves or schedules CMS records. The legacy filename `final-release-30-day-calendar.csv` now mirrors the revised 15-week proposal.

Publication remains request-driven. The Supabase projection supplies approved records to the server; application validation checks bilingual completeness, approval identity/digest, publication state and the due timestamp on every uncached public request. Time passing does not deploy the website or invoke a separate publishing job. Blog pages, feeds and sitemap use dynamic requests; ordinary due articles do not require a separate deployment once the approved production integration is active. Edits invalidate approval. Related links and inline blog links respect public eligibility.

BlogPosting and BreadcrumbList data, Organization author information, canonical URLs, EN/KO/x-default alternates, article metadata, localized Open Graph/Twitter cards and bilingual RSS feeds are implemented. Draft URLs return 404, private previews are authenticated/local-only and noindexed, and unapproved articles are absent from public feeds and sitemap.

Actual Netlify environment variables, credits, production CDN behavior and a live scheduled boundary cannot be certified without the approved deployment and authenticated hosting access. They remain production acceptance items. The public publication gate remains off. The existing logo, typography, engineer cards/profiles, How It Works, scope, footer and green WhatsApp refinements are preserved.

## Verification

- Production build and TypeScript compilation passed; lint passed.
- 30 articles/60 rewrites validated, all existing identities retained, all image/social assets present, unique localized titles/primary keywords and no duplicate long paragraphs.
- 136 actual browser viewport checks passed: all 60 article versions at desktop/mobile widths, both listings at 1440/1024/768/390px, empty search, filtering, pagination and localized home regression views. No overflow, broken loaded images or browser page errors were detected.
- Twenty WCAG A/AA automated scans passed across listing and representative article views. This is automated evidence, not a claim of exhaustive accessibility certification.
- Nine additional actual browser checks passed: search submissions, pagination clicks, table-of-contents links and keyboard-focused tables in both languages, plus a Korean offline preview.
- All 60 unapproved public article URLs returned 404; feeds had no draft items and sitemap omitted draft URLs.
- All 60 unapproved sharing-card URLs returned 404. Two synthetic eligible cases delivered valid WebP images; withdrawal and invalid paths were rejected. The 60 private image files have verified 1200×630 dimensions, and the former public static paths are absent.
- Synthetic in-memory tests passed Tuesday/Friday scheduling and due-time boundaries, paired-language visibility, approval-digest invalidation, draft-revision protections, duplicate guards and empty/invalid weekday rejection. Mock provider/RSS tests confirmed uncached reads, future/draft exclusion and fail-closed errors. No real CMS mutations were used.
- Existing approved pricing and engineer profile regressions passed. No real email was sent.
- Final packaging verification passed across all 24 server traces: zero verification files, `.env.local` files or unapproved article/source bodies; the sharing-image function retains all 60 required private assets. The reviewed JSON exactly matches the local article collection. Artifact hashes and the final build ID are recorded in `verification/blog-refinement/final-evidence.json`.

Machine-readable evidence is under `verification/blog-refinement/`, including `content-tests.json`, `provider-tests.json`, `share-image-tests.json`, `browser/results.json` and `browser/interactions.json`. The read-only database report is `verification/professional-refinement/live-blog-readonly.json`. Server file tracing explicitly excludes local verification artifacts, mock stores and unapproved article/source bodies; the guarded sharing-image route retains its 60 required private assets. This prevents local review evidence from being accidentally bundled with a future production function.

The next release step remains owner review of this concrete package, an approved launch date, and explicit consolidated deployment authorization. Nothing has been approved or published automatically.
