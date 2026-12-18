> Historical workflow: current scheduling and activation instructions are in [the daily launch strategy](final-blog-publishing-strategy.md) and [the 30-day review calendar](daily-30-day-editorial-calendar.md). Older release authorizations and queue instructions below do not authorize deployment or activation of this candidate.

# Private bilingual blog operations

The current development project is connected and all14 real database/provider/anonymous-permission tests passed. Eight original drafts remain unapproved. Follow `cms-administrator-acceptance-guide.md` for the current real-development interface steps and `initial-eight-proposed-publication-schedule.csv` for the proposed editorial dates. The mock and initial provisioning sections below are reference; do not recreate the working project, keys or schema. HTTP/hydration/editor-session/framework-cache acceptance is recorded separately.

## Local mock setup

Use the manual preview instructions in `browser-runtime-testing-instructions.md`; the agent did not retry the blocked server commands. Set `CMS_PROVIDER=mock`, `BLOG_ADMIN_ENABLED=true`, a newly generated random `BLOG_ADMIN_SECRET` of at least 32 characters, and `BLOG_ADMIN_NAME` to the authorized reviewer. Keep `BLOG_PUBLICATION_APPROVED=false` while managing drafts. Do not put secrets in client variables, source files or chat.

Open `/admin/blog/`, sign in using the owner-issued administrator key, and load content. The server reads the eight source drafts initially. Changes are persisted atomically in ignored `verification/cms-local-store.json`, leaving `content/articles.json` untouched. The mock is explicitly rejected on Netlify and Vercel and is not production storage. Export that private JSON file before removing it. Tests refuse to overwrite an existing administrator store.

## Normal editorial workflow

1. Create an article or choose Edit / preview. Use a stable unique slug. Published identities cannot be renamed in place.
2. Edit English and Korean separately. Enter title, introduction, primary/secondary keywords, SEO title, meta description and sections. Associate one of the approved local images. Enter the real author/editorial organization, category, approved service/profile references and HTTPS sources. Incomplete translations can be saved privately, but approval requires complete valid translations.
3. Preview unsaved work in either language. This is an escaped editorial preview, not an indexed public URL or final runtime test. Save as draft. Every saved edit withdraws prior approval and removes its approval digest.
4. Select reviewed articles in the desired publication order. Approve selected without scheduling leaves them private indefinitely. To queue them, select a future first date, time zone and daily time, then Approve and schedule one per day. Default: 09:00 Asia/Seoul. Existing occupied days and invalid/past times are rejected. Batch scheduling re-approves the exact content and schedule.
5. A scheduled article becomes published when a public request reaches its due instant. There is no cron job, production rebuild or paid scheduler. The stored status remains approved with an integrity digest; the interface derives approved, scheduled and published states. An unscheduled approval cannot become public merely because time passes.
6. Blog search/categories, related service links and sitemap use the same valid, due-only collection. Saving an article as draft withdraws it on the next fresh public request. A conflict means someone saved a newer revision: reload and reconcile; do not overwrite blindly.
7. Sign out when done. Sessions expire after eight hours. Rotate the administrator key to revoke all existing sessions. This is a single trusted administrator workflow, not a multi-user roles or audit-history product. Use a password manager to issue a generated key; no human-memorable password is assumed.

## Recommended remote setup: Supabase Free

The exact current project/region, versioned migration, RLS, modern secret-key, local environment and future Netlify steps are in **supabase-setup-and-migrations.md**. The daily7/30 queue and ChatGPT JSON import procedure is in **daily-article-management.md**. Those detailed instructions supersede any legacy-only key guidance below.

Owner actions, not executed here:

1. Create a Supabase account and a **Free** project in an appropriate region. Do not select a paid plan or enable paid add-ons. Review the current commercial terms and usage dashboard. See https://supabase.com/pricing.
2. In the project SQL editor, review and execute `cms/supabase-schema.sql` once. It creates one private row, enables RLS, removes anonymous/authenticated table/function access and grants only the server service role. Do not add public policies. The RPC uses invoker permissions and an empty search path.
3. Copy the project URL and preferred modern server secret into `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in the owner's environment. A legacy `SUPABASE_SERVICE_ROLE_KEY` JWT remains a fallback; do not substitute a browser publishable/anon key. Protect it as a full privileged credential. Never use a NEXT_PUBLIC prefix.
4. Configure `CMS_PROVIDER=supabase`, the administrator variables above, and `BLOG_ADMIN_ORIGIN` to the exact HTTPS origin. Keep `BLOG_PUBLICATION_APPROVED=false` initially. Keep existing search/release gates unchanged.
5. The database starts empty. To migrate the eight reviewed source drafts, generate an offline import using `node scripts/export-supabase-drafts.mjs`, inspect the ignored SQL file, and execute it in the project SQL editor **only while the store is empty at revision zero**. The SQL refuses to replace existing editorial content. This does not approve anything.
6. Complete the real integration acceptance checks: sign in; create/edit a disposable draft; verify anonymous REST and RPC requests cannot read/write; check the source drafts remain private; test stale-revision rejection; test a future schedule, public boundary and withdrawal with a disposable record in an authorized private environment. Confirm service links, categories, search and sitemap, plus actual Next/Netlify cache invalidation. These checks remain pending account access and permitted runtime testing.
7. Export the private store periodically from the SQL editor or authorized administrative GET response. Free service does not supply this application's version history or restore workflow. Monitor database size and egress. Resume a paused project through the owner dashboard if required; do not create traffic solely to defeat inactivity rules.
8. Only after final release approval may the consolidated code and secrets be released and `BLOG_PUBLICATION_APPROVED=true` enabled. No deployment or external writes were performed here. Later article edits use the database and require no production deployment. Adding a brand-new local image asset still requires an authorized code release; selecting an existing image does not.

## Caching contract

Supabase public delivery caches the server-only approved projection for 900 seconds under tag `articles`; management reads/writes use no-store. The due-time and integrity filter runs after cache retrieval on every blog/sitemap/related-service request. Therefore preapproved future articles become eligible without a timer or cache refresh. Management mutations expire the tag using `revalidateTag('articles', {expire:0})`, so the next fetch blocks for fresh content. Cached responses contain no draft rows, and no private collection is returned by public routes. Already delivered pages and browser history cannot be recalled.

Direct SQL edits bypass application validation and cache invalidation; use the UI after initial migration. A manual database withdrawal may take up to the 15-minute delivery refresh plus an additional stale refresh request. During an urgent CMS outage, disable publication through the owner's approved operational process. Public failures are fail-closed; no draft fallback is used. No zero-downtime CMS SLA is claimed.

Existing Contentful and Sanity read/export adapters are retained for compatibility, but Contentful Free is not recommended for this commercial site and Sanity's private dataset requires a paid plan. The new administrator writes support only mock and Supabase. No Contentful/Sanity management integration is claimed.
