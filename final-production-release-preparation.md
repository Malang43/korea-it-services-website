> Superseded for current scheduling/release authorization by [the daily launch strategy](final-blog-publishing-strategy.md) and [the owner-review calendar](daily-30-day-editorial-calendar.md). This file is retained as historical evidence. No deployment or activation is authorized by this older document.

# Consolidated production release — stopped before push

The owner has approved korea-it-website-dev as the initial production CMS, reports Netlify credits available, and explicitly maintains a push hold. Earlier conditional release authorization does not lift this latest hold. No release commit, push, deployment or publication has occurred. This document supersedes earlier readiness claims for the currently pending source revision.

## Current verified state

- Live production commit: `a91e3b45077b7b1be81c2842fc20e82db45d320f`, independently read from the homepage build-commit metadata and matching remote main. Record this as the rollback reference.
- Existing production sitemap:80 URLs at the baseline check. This is not the pending release count. Existing production `/admin/blog/` returns404.
- Development Supabase:30 bilingual records /60 versions, all unapproved unscheduled drafts, revision27. Two read-only snapshots match. Local payloads and database records are canonically identical.
- All60 language versions pass structure, metadata, unique-intent/title, image/alt, encoding and contextual-link checks.134 contextual links and15 distinct reference URLs were checked; all15 sources returned HTTP200. Retrieval is not complete factual/editorial validation. No article is represented as editorially approved.
- `final-article-editorial-approval-list.csv` is the single30-article approval list, with topic-specific technical/translation and organizational-authorship checks. Keep all records draft until that review is resolved.
- Actual protected CMS/browser checks passed on the existing owner-run server, including all60 English/Korean private article previews,60 draft-route404 responses, administration and unchanged store contents;62 screenshots are retained in `verification/final-release/cms-all-previews/`. No identical paragraphs repeat across the401 English or401 Korean paragraphs. These checks do not establish acceptance of the unbuilt card/cache refinements or guarantee translation quality/originality against all external publications.
- The current owner-run website does not serve the latest source classification/card refinements. New-build browser, accessibility, typography, SEO and performance acceptance remain required.
- npm audit:0 vulnerabilities. TypeScript, ESLint, approval/time-boundary/sitemap tests and five real GET-only Supabase authentication/access tests passed. Pricing/email validation tests are mocked; no real customer emails were sent.

## Publication mechanism and calendar

The Supabase public reader now uses `cache: 'no-store'`; the previous900-second Data Cache could retain an empty pre-publication result. Blog pages, article routes, sitemap and related-reading components use request-time rendering. Editorial approval digests, publication state and timestamps still gate every public article. Future/draft records stay private; withdrawn records are excluded on the next request. No article-specific Git push or full deployment is needed once the CMS release is operating.

This is request-driven visibility, not a paid cron process or a guarantee that a page refreshes while no request occurs. A currently open browser may need navigation/reload. Netlify runtime/cache behavior must still be checked on the actual release; no production cache success is claimed from a local mock.

`final-release-30-day-calendar.csv` contains30 relative daily slots: one English/Korean pair at09:00 Asia/Seoul /05:00 Asia/Karachi. No confirmed first date exists because deployment and editorial acceptance have not occurred. After confirmed deployment acceptance, `node scripts/prepare-release-calendar.mjs <successful-deployment-ISO-timestamp>` generates concrete dates beginning with the first09:00 KST strictly after that timestamp. This command only writes a local calendar. Schedule accepted records through the protected CMS after that success; it does not require another site deploy. Never enable an already-due queue before the successful release.

## Production database decision and setup

The owner chose the existing korea-it-website-dev project as the initial production CMS. No additional project, migration, key rotation or content import is needed. Preserve its existing schema, RLS, keys and30 records. The local source registers it as a protected production target; three destructive test/import entrypoints reject it before network access, and application writes require the accepted production build plus CMS_ENVIRONMENT=production. Local development becomes read-only. No project, paid service, key or database record was changed.

The previously prepared private production-draft-import.sql is an unused alternative for an empty separate project. Do not run it against the approved existing project. Existing RLS/backend-only grants remain unchanged; read-only API security checks pass. The separate single-administrator HMAC session remains the application authentication method, not Supabase Auth/MFA.

## One combined owner-action list before any push

1. Netlify credits are reported available by the owner. Account settings/balance are not independently accessible; preserve the explicit push hold. Confirm the existing site/repository/main-branch configuration in the final dashboard pass. No purchase or deployment is authorized now.
2. Use the existing approved korea-it-website-dev project and privately configure its existing server URL/key in Netlify. Set CMS_ENVIRONMENT=production in Netlify; leave local development read-only. Do not initialize/reimport the existing database or change its permissions unnecessarily.
3. Resolve the single30-article editorial list, including Korean/technical review and the genuine organizational byline. Confirm which articles are approved for publication; no approval is inferred from a deployment instruction.
4. Apply/confirm the exact `production-environment-release-table.csv` in the Netlify Production context in one dashboard pass. Actual Netlify existence/values remain unknown; local presence is recorded separately. Preserve working Resend/Zoho delivery settings and search verification tokens. Do not copy mock/test/development-only variables into production. `CONTACT_PRODUCTION_BUILD`, `CMS_PRODUCTION_BUILD`, `SITE_INDEXING_BUILD_APPROVED`, `NETLIFY`, `CONTEXT` and `COMMIT_REF` are build/platform supplied; do not spoof them in Netlify.
5. Perform the single owner-run local rebuild/restart with release publication/email sending disabled, then complete current-build normal-navigation, all cards/popups,20 profiles,14 service pages, typography screenshots at the requested viewports, accessibility, forms/CMS read-only, SEO and performance acceptance. Agent-run server startup remains blocked by the earlier automatic approval review; no bypass is authorized.
6. Only after the owner lifts the explicit push hold and the above passes: finish the proposed application-file allowlist/staged diff and secret scan; create one consolidated commit and push main once. Wait for the Netlify build and inspect any failure before retrying. Confirm source commit, site/API/security/SEO/crawler/sitemap/admin/cache behavior, then schedule editorially accepted pairs after successful deployment. Preserve no-real-email testing unless a necessary owner-approved controlled delivery test is requested.

## Environment and email details

The consolidated production-netlify-environment-checklist.md and matching CSV list32 rows (manual required/preserve-if-used variables plus three automatically compiled non-secret constants), their safe value/source, secret classification, scope, local presence and unknown Netlify state. `BLOG_TIMEZONE`/`BLOG_PUBLISH_TIME` are optional CLI overrides; the current stored CMS schedule is09:00 Asia/Seoul. `SUPABASE_PUBLISHABLE_KEY` is a security-test input, not a required production backend key. Legacy `SUPABASE_SERVICE_ROLE_KEY` is an alternative only when no modern secret key is used. No paid AI variables are required.

The application sends via the existing Resend HTTP integration; Zoho remains the receiving mailbox/DNS arrangement. No SMTP/DNS/sender change is proposed. Maintain the current approved business identity/contact/branding variables in addition to the table; do not overwrite phone and WhatsApp values with each other.

## Credits, deployment and rollback

For a credit-based Netlify plan, one successful production deployment currently costs15 credits, plus traffic/compute/bandwidth usage. The account balance and actual plan must be confirmed; total usage cannot be predicted exactly. [Netlify credit documentation](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work/). Netlify documents Next.js SSR and cache integration, but actual compatibility/performance must be verified on this release. [Next.js on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/).

If rollback is required, select and republish the existing successful Netlify deploy for commit `a91e3b45077b7b1be81c2842fc20e82db45d320f` after inspecting its deployment identity. Do not force-reset or force-push main. Database content is independent of a website rollback; do not restore/overwrite development or production content automatically. Stop scheduling new posts during incident handling. Review account billing before an additional production publication; rollback cost is not assumed free.

Final public URLs after successful release: https://onsiteitdesk.com/ ; https://onsiteitdesk.com/blog/ ; https://onsiteitdesk.com/ko/blog/ ; https://onsiteitdesk.com/admin/blog/ . The administrator is protected. Final commit, deploy status, concrete first date, actual new sitemap count and new-build performance remain pending, not fabricated. Model expectation:102 static eligible URLs, plus two per due bilingual article (164 when all30 are legitimately published, including the two resource hubs).
