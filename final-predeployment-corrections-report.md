# Final pre-deployment corrections

16 December 2026. **Final local acceptance passed. Ready for owner review; production deployment remains unauthorized.** No commit, push, deployment, purchase, production configuration change, real email or article publication has occurred. The server remains running at http://127.0.0.1:3103/.

## Prepared changes

- Replaced all ten bilingual engineer biographies with concise individual introductions based on existing roles, skills and locations. Rewrote technical skill descriptions as professional capabilities rather than customer work-order instructions. Removed repeated implementation disclaimers. Missing career duration, employment, manufacturers, qualifications and projects remain unpublished.
- Lee is first in the published list, homepage, default directory browsing and relevant booking options. The existing photo, Busan location, L2 level and $59 rate are unchanged. Owner-confirmed Korean Native and English Expert are shared across cards, popups, standalone pages and booking interfaces. Other engineers show their approved languages without unsupported proficiency labels. Categories are Native, Expert, Advanced, Intermediate, Conversational and Basic.
- The same public engineer projection supplies homepage cards, directory, actual View Profile popups and full pages. Six individual-context FAQs per engineer are shared by popups and full profiles. Duplicate standalone header pricing was removed; the booking section retains the rate and concise commercial conditions.
- Rewrote eight commercial service categories across the existing fourteen localized URLs. Rack & Stack retains the server/data-center anchor. Detailed technical scope, technologies, enterprise/MSP benefits, service-specific coverage, short preparation lists, quotations, relevant profiles and eight FAQs per category are visible through the active customer-facing components. Each category covers the twelve requested locations without inventing offices or resident teams. Service metadata uses the revised commercial copy.
- Added shared English/Korean footer and About trust sections. Clutch and TechBehemoths link to real company profiles. Google and GoodFirms URL configuration remains empty until supplied. Platform names are plain text links, not fabricated certification graphics. No GoodFirms PRO badge, Bing verification claim, fictitious rating or review was added.
- Article presentation now includes the existing author identity, a factual organizational description where the author is Onsite IT Desk Editorial, and the modification date, alongside the existing publication date, categories, alt text and related links. No named author, professional qualification or personal authorship was invented. All thirty bilingual drafts remain untouched and unapproved; named-author attribution needs genuine owner evidence.
- Existing branding, navigation, pricing/travel rules, photos, booking/quotation/partner functionality, Resend/Zoho settings, Supabase schema/security and article records are preserved. The distinct Google telephone and WhatsApp numbers were not overwritten.

## Evidence obtained before the new build

Passed TypeScript, full ESLint, shared profile/popup approval-gate checks, ten engineer identity/photo/booking safeguards, thirty-four offline profile/service previews, approved pricing and travel arithmetic, request validation and mocked dual email delivery, CMS provider/privacy checks, mocked administrator auth/CRUD/concurrency/approval/scheduling/cache invalidation, and thirty-draft content validation. No real CMS writes or email delivery were used for these regressions.

Secret comparison against source, public assets and existing browser bundles found zero exposed files. Values were compared in memory and never printed or saved. `.env.local`, `Engineers/profiles.private.json` and the private approval worksheet are Git-ignored. Browser bundles must be rescanned after the owner build.

The original running build's actual HTTP audit covered 106 localized routes and 108 internal targets: zero broken targets, metadata/canonical/hreflang/H1/hierarchy/missing-alt findings. This is a **before** baseline, not acceptance of the rewritten content. Existing Google/Bing/Naver verification configuration and search/training policy were not edited. Local noindex and private administration exclusions remain enabled.

| Local unthrottled baseline, median of 3 fresh browser contexts | LCP | CLS | Resource transfer |
| --- | --- | --- | --- |
| Homepage, 390px | 1,092ms | 0 | 501,225 bytes |
| Network service, 390px | 584ms | 0 | 466,511 bytes |
| Homepage, 1440px | 556ms | 0 | 582,401 bytes |
| Network service, 1440px | 536ms | 0 | 466,511 bytes |

These are unthrottled local laboratory results, not field Core Web Vitals. INP is not measured. The optional Lighthouse tooling was unavailable; scripts/measure-predeployment.mjs uses Chromium PerformanceObserver in three fresh contexts per route and viewport. The final after-build run was made after other browser suites had finished.

| Final running build, median of3 | LCP | CLS | Resource transfer | Resource requests |
| --- | --- | --- | --- | --- |
| Homepage,390px | 960ms | 0.0000 | 496,224 bytes | 26 |
| Network service,390px | 656ms | 0.0000 | 462,098 bytes | 21 |
| Homepage,1440px | 588ms | 0.0000 | 576,936 bytes | 30 |
| Network service,1440px | 1,184ms | 0.0001 | 462,098 bytes | 21 |

All final sampled LCP values are below2.5 seconds and CLS below0.1. Transfers decreased slightly; LCP varied, including a slower desktop network sample, so no overall speed improvement is asserted. These local tests do not establish production latency or INP. Raw comparison files: verification/predeployment/before/performance.json and after/performance.json. Existing responsive WebP images, lazy loading and route-specific form/calculator code splitting remain in use; no visual redesign or speculative optimization was introduced.

## Actual rebuilt acceptance

The owner-started production build `0yqfKOGiGF-BKV74VI2pb` matched `.next/BUILD_ID` and served the new content. The main customer-navigation suite passed twenty bilingual card/popup interactions, twenty mobile popups, twenty full profile pages and fourteen service pages through normal homepage navigation. Lee was first and his confirmed languages were visible. Fourteen additional localized pricing/form/partner/About/Contact/blog routes passed desktop/mobile browsing, trust-link and overflow checks. The suite retained153 actual screenshots and recorded zero JavaScript/hydration errors.

The actual technical SEO audit passed106 localized routes and108 internal targets with zero findings or broken targets. Separate exact content/SEO checks passed34 profile/service routes and16 localized service categories. Built output also passed106-page metadata/link/fragment/alt/orphan checks. See `verification/predeployment/after-technical-seo.json`, `after-navigation/results.json` and `verification/mini-cv/runtime/content-seo.json`.

Actual calculator interactions passed in both languages: L2, two engineers, two hours produced $236 labour and passed the quantities into the quotation URL. All four bilingual booking/quotation engineer-selection flows showed Lee first with Native/Expert labels and allowed selection. No request was submitted. Actual protected CMS sign-in passed; seven/thirty batch selection and private bilingual previews worked, all60 draft URLs returned404, public blog/sitemap omitted drafts, and the database revision/payload were unchanged. Evidence: `verification/predeployment/form-interactions/results.json` and `cms-readonly/results.json`.

Automated accessibility audited36 route/viewport combinations. Thirty-two had no findings; the four homepage variants shared one issue: the horizontal technology strip was not keyboard-focusable. The source adds `tabIndex=0`, a region role and a localized accessible name without visual/layout changes. TypeScript and focused lint passed. The owner rebuilt again, and **all four affected homepage combinations now pass axe with zero findings**. Actual focus and ArrowRight scrolling passed in both languages at390px and1440px. The other32 unchanged route/viewport combinations retain their clean results. Automated axe is not a complete manual accessibility certification.

Final running build **`aOhGhEVOCZXb1z-sB7cSN`** matched `.next/BUILD_ID` in all four focused browser checks. Lee remains first. Twelve official favicon/Apple/logo requests using Googlebot and Googlebot-Image user agents returned HTTP200 with image content types. The final browser-bundle/source secret scan found zero exposed files. Evidence: `verification/predeployment/final-build-focus.json`, `accessibility-homepage-final.json` and `secret-scan.json`. The earlier broad navigation suite's build was `0yqfKOGiGF-BKV74VI2pb`; the sole application change between those builds was this homepage accessibility attribute correction. No further local rebuild is pending.

The earlier automatic approval review rejected agent-run startup as blocked by policy. Both required restarts were owner-run. The following commands retain the acceptance workflow for reproducibility; the work is complete and passed unchanged suites need not be repeated merely to reproduce screenshots:

```powershell
node scripts/verify-final-predeployment-browser.mjs
node --conditions=react-server scripts/verify-mini-cv-runtime-content.mjs
node --conditions=react-server scripts/audit-final-predeployment.mjs after
node scripts/measure-predeployment.mjs after
node scripts/audit-predeployment-secrets.mjs
node scripts/verify-predeployment-accessibility.mjs
node scripts/verify-final-cms-readonly.mjs
node scripts/verify-built-seo.mjs
node scripts/audit-built-links.mjs
```

The first suite follows the actual homepage to cards/popups/full profiles and service directory, checks Lee first and confirmed languages, all twenty localized profiles, fourteen services, FAQ counts, trust links, forms, blogs and unauthenticated administrator protection. It retains actual desktop/mobile screenshots. Screenshots, accessibility results, build identity, after metrics and final readiness are now recorded in this report and the linked evidence. Form browsing must not send real messages. Real draft approval or scheduling is not authorized.

The exact startup instructions are retained in [final-predeployment-owner-rebuild.md](final-predeployment-owner-rebuild.md). Accessibility tooling was installed outside the project dependency tree in the local temporary tooling directory; application packages and production resources were not changed. The CMS browser suite blocks article POST writes and checks the existing thirty drafts without approval or scheduling.

Review the [single local review index](verification/predeployment/manual-review.html), [153 navigation screenshots](verification/predeployment/navigation-gallery.html) and [eight protected-CMS screenshots](verification/predeployment/cms-readonly/gallery.html). Six additional calculator/booking screenshots are in `verification/predeployment/form-interactions/`. Sixteen focused card/footer/About/service screenshots are in `verification/predeployment/final-visual/`; desktop cards, Lee's popup, footer trust and Korean mobile About trust were visually inspected. Google/GoodFirms remain unlinked plain platform names until real URLs are supplied; no false badge imagery is shown.

The final owner restart was followed by these focused checks:

```powershell
node scripts/verify-final-build-focus.mjs
node scripts/verify-predeployment-accessibility.mjs homepages
node scripts/measure-predeployment.mjs after
node scripts/audit-predeployment-secrets.mjs
```

The keyboard/build suite verifies both locales and viewports, actual ArrowRight scrolling, Lee's position and official icon/logo asset responses with Googlebot/Googlebot-Image user agents. The other32 accessibility combinations already passed and their content is unchanged by the one homepage attribute correction.

## Owner facts and external dependencies

- Private per-engineer approval worksheet: `verification/predeployment/private-engineer-approval.json`. Complete career history, permitted employer/project details, genuine qualifications and manufacturer-specific evidence before adding them publicly. Lee's language confirmation is the sole new proficiency evidence supplied in this request.
- Confirmed public profiles: [Clutch](https://clutch.co/profile/onsite-it-support), [TechBehemoths](https://techbehemoths.com/company/onsiteitdeskcom). Both publicly retrieved on 16 December 2026. Clutch publicly shows no reviews; no review score was invented. Directory summary rate/team fields still require owner consistency review rather than copying them into website claims.
- GoodFirms is owner-reported Verified on Free Partner, 62% complete, with PRO not activated. Google is owner-confirmed verified/managed. Exact public URLs remain pending in `pendingCompanyProfiles` in `src/lib/external-authority.ts`; adding a URL must use the actual company listing. Clutch review submission remains a separate customer action and is excluded from Organization sameAs.
- Existing official LinkedIn/Facebook defaults are preserved. Google telephone +82 10-5715-6552 and owner WhatsApp +82 10-6492-0015 represent different channels; neither was automatically changed.
- No fabricated platform badges are used. An authentic embeddable badge can be added only from authorized assets appropriate to the earned status. Missing badge assets do not justify recreating a verification logo.
- Named article authors and personal technical biographies require actual authorship confirmation. Existing organizational attribution remains accurate pending that evidence. Existing thirty-article source/editorial reviews and draft imports are preserved; no new approval or schedule was created.
- Google FAQ rich results are not promised. The source contains no FAQPage graph. FAQs serve users. Google's [documentation updates](https://developers.google.com/search/updates) are the current reference for discontinued search appearances.

## Sitemap and production configuration

Local XML has **0 URLs** under the existing noindex gates. The unchanged eligible static inventory is **102 URLs**. If all thirty bilingual drafts are explicitly approved and due, the existing forecast becomes **164**, including the two blog hubs. No service/profile URL was added or renamed.

Keep existing production environment values, credentials, email configuration and CMS project unchanged. Required names remain `NEXT_PUBLIC_SITE_URL`, `CMS_PROVIDER`, `SUPABASE_URL`, the existing server-only Supabase secret variable, `SUPABASE_PUBLISHABLE_KEY`, `BLOG_ADMIN_ENABLED`, `BLOG_ADMIN_ORIGIN`, `BLOG_ADMIN_SECRET` and the established email/provider and business-contact variables. Search launch flags `SEARCH_LAUNCH_APPROVED`, `SEARCH_INDEXING_APPROVED`, `CONTENT_PUBLICATION_APPROVED` and blog publication remain separate owner decisions. Never put server secrets in `NEXT_PUBLIC_*` or client source. No production flags were activated here. Existing hosting/CMS cost estimates remain in `cms-cost-and-resource-report.md`; this revision activates no paid services.

Before one future deployment: confirm Netlify credits, inspect the full accumulated diff, supply the production configuration privately, complete owner technical/Korean review and give explicit release approval. Current readiness is **local acceptance complete; awaiting owner review and explicit consolidated production release authorization**. Real production CDN/cache, live search indexing, crawler visits, production email deliverability and field Core Web Vitals remain post-release checks, not conclusions of this local verification.

## Rollback for a later authorized release

Retain the prior successful production deployment identifier and a private snapshot of existing environment names/values before any future release. If customer navigation fails, restore that known-good Netlify deployment through the owner's approved workflow and confirm booking/quotation/privacy gates. This correction does not migrate schema or modify CMS records, so do not reset Supabase or reimport drafts as a website rollback. Article withdrawal and scheduling remain separate CMS operations requiring appropriate owner authorization. No rollback or deployment action is performed now.

## Changed implementation files

`src/data/published-engineers.ts`; `src/lib/engineers.ts`; `src/lib/engineer-cv.ts`; `src/lib/engineer-directory.ts`; `src/lib/external-authority.ts`; `src/lib/site-config.ts`; `src/content/engineer-mini-cv.json`; `src/content/engineer-skill-details.ts`; `src/content/engineer-faq.ts`; `src/content/service-commercial-detail.ts`; `src/content/platform-seo.ts`; `src/components/koreatech/engineer-cv-sections.tsx`; `src/components/koreatech/engineer-landing.tsx`; `src/components/forms/request-form.tsx`; `src/components/koreatech/platform-pages.tsx`; `src/components/koreatech/service-commercial-sections.tsx`; `src/components/koreatech/enterprise-service-panel.tsx`; `src/components/koreatech/business-verification.tsx`; `src/components/koreatech/platform-footer.tsx`; `src/components/koreatech/business-pages.tsx`; `src/components/koreatech/website.tsx`; `src/components/koreatech/mini-cv.css`; `src/components/editorial/article-author.tsx`; `src/components/koreatech/blog-pages.tsx`. The final keyboard-access change is in src/components/koreatech/enterprise-home.tsx. Relevant audit/regression scripts and trackers are also updated. Earlier accumulated project changes are preserved and are not attributed solely to this correction.


## Monthly resource estimate,16 December2026

No new paid service is activated. Additional CMS subscription is USD0 within the existing Supabase Free allowance. Hosting depends on the owner account and usage; Free is USD0 within300 credits, while current Personal/Pro list prices are USD9/USD20 monthly. Sources and limits are in [cms-cost-and-resource-report.md](cms-cost-and-resource-report.md), rechecked against [Supabase pricing](https://supabase.com/pricing) and [Netlify pricing](https://www.netlify.com/pricing/).

An updated planning scenario uses0.55MB delivered per cold view and30 resource/web requests per view, with1GB memory and0.25 seconds for a dynamic view as an unmeasured compute assumption. At1,000 monthly views: about17.69 credits before releases, or32.69 including one15-credit release. At10,000 views: about176.94 credits before releases, or191.94 with one release. At50,000 views: about884.72 credits before releases, exceeding the Free limit. These are planning calculations, not a measured production bill; caching, bots, RSC traffic, other projects and actual function execution change usage. Netlify credits must be checked by the owner before any release. No credits were purchased or consumed by local builds.
