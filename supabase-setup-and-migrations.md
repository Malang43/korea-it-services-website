# Supabase development setup and future release configuration

Current decision,16 December2026: the owner approved the existing korea-it-website-dev project as the initial production CMS. Do not create another project, rerun initial migrations/imports, rotate working keys or replace its records using the historical setup below. Use `production-netlify-environment-checklist.md` for the current release configuration. Development mutation tests are now blocked for this target; local review is read-only. The application guard becomes active in the consolidated rebuild. The following dated initial-setup material is retained for reference only.

Checked 15 December 2026. No project credentials are configured in this workspace. No project, paid service, migration or live CMS test has been activated. Complete the following through the authorized representative's account; put secrets in the local environment or hosting secret settings, never in chat.

## 1. Create the development project

1. Sign in at [Supabase](https://supabase.com/dashboard). Protect the owner's account using its available MFA controls and a password manager. Use the actual business owner/organization rather than a developer's personal production account.
2. In the organization settings, verify the subscription says **Free**. Check the owner/admin account has an available free project allowance across all organizations, not just this organization. Select **New project**, choose that organization, and name the project `onsiteitdesk-development` so it cannot be confused with production.
3. Generate and save the database password privately. The website's REST adapter does not need that database password or a direct PostgreSQL connection string. Do not enable paid compute, branches, custom domains, point-in-time recovery or other add-ons.
4. Choose the specific **Northeast Asia (Seoul), ap-northeast-2** region if available and consistent with the business's requirements. This is appropriate for the Korea-focused business; also check the future Netlify function region because server-to-database latency matters. If unavailable, compare Tokyo/Singapore and confirm the business's data-location requirements before selecting. An existing project's region cannot be changed in place. [Official regions](https://supabase.com/docs/guides/platform/regions).
5. Wait until the project is healthy. Record its project reference and region in the private owner handover. A separate development project is required for mutation tests; a paid preview branch is unnecessary. Do not run the acceptance harness against production.

## 2. Apply the schema migration

1. Open the development project's **SQL Editor**, start a new query, and check the selected project name/reference.
2. Open `cms/migrations/202612150001_blog_store.sql` from this workspace. It is the versioned baseline migration for the existing `cms/supabase-schema.sql`; apply either baseline once, not two different unreviewed versions. For an atomic application, surround the migration text with `begin;` and `commit;` in the SQL Editor. Review the text, then run it.
3. It creates only `public.blog_store`, initializes the `main` row at revision zero, enables RLS, revokes client-role access, and installs two server-only RPCs: `save_blog_store(integer,jsonb)` and `read_public_blog_store()`. Saves increment the revision only when the expected revision matches. The functions are SECURITY INVOKER with an empty search path.
4. Open and run `cms/verify-security.sql`. A missing table, disabled RLS, client grants, unexpected policies, security-definer function or missing server grants must stop acceptance. Its final result should show one `main` row and zero articles on a fresh project. This read-only assertion script has not been executed against a real database here.
5. Do not create a public read/write RLS policy, grant `anon` or `authenticated` access, or connect a browser directly to this table. Application administrators authenticate to the website server; they are not automatically Supabase database users. The backend secret maps to service_role and bypasses RLS, so server authorization remains essential.
6. Record the migration filename/date in the owner's release log. For a pre-existing project, export the existing row first. The baseline is additive/idempotent and does not replace the row; future schema changes need their own reviewed migration. Never reset a populated database to repeat setup.

## 3. Load the eight drafts

In a local terminal:

```powershell
Set-Location -LiteralPath 'D:\Bhai Muzahir Website'
node scripts/export-supabase-drafts.mjs
```

Inspect `verification/cms/supabase-drafts.sql`, then paste it into a new SQL Editor query in the same development project and run it. It only imports while the store is empty at revision zero; it rejects any existing/modified content. It imports drafts without approval fields and sets revision one. Run the read-only security check again; the article count should now be eight, with every status draft. Do not repeat the import against a populated store. Later drafts should use the administrator interface's JSON import.

## 4. Configure server credentials and administrator access

1. In project **Settings > API Keys**, create/select a backend **secret** key (`sb_secret_...`). Copy the project URL from the Connect/project settings. Do not select a browser publishable key for backend writes. The updated adapter supports the modern secret key; a legacy service_role JWT remains a compatibility fallback. Secret keys belong on the `apikey` header rather than as JWT bearer tokens. [Official API key guidance](https://supabase.com/docs/guides/getting-started/api-keys).
2. Create `.env.local` in the repository root using the template below. This file is ignored by Git. Verify that with `git check-ignore .env.local`; never add it to source control or copy its contents into a report. Replace placeholders privately in your editor.
3. Generate a separate random administrator key of at least 32 characters in a password manager. It is **not** the database/API secret. Store it as `BLOG_ADMIN_SECRET` and use it to sign in at `/admin/blog/`. Use the authorized reviewer's real display name in `BLOG_ADMIN_NAME`.
4. Keep publication false initially. The UI uses signed eight-hour HttpOnly, SameSite=Strict sessions; hosted sessions require HTTPS and Secure cookies. Changing the administrator key invalidates existing sessions. This is a single trusted administrator workflow, not a Supabase Auth login or multi-user MFA product. Supabase dashboard MFA does not add MFA to this application login.

```dotenv
NEXT_PUBLIC_SITE_URL=https://onsiteitdesk.com
CMS_PROVIDER=supabase
CMS_ENVIRONMENT=development
SUPABASE_URL=https://REPLACE_PROJECT_REF.supabase.co
SUPABASE_SECRET_KEY=REPLACE_PRIVATELY
BLOG_ADMIN_ENABLED=true
BLOG_ADMIN_SECRET=REPLACE_WITH_SEPARATE_RANDOM_ADMINISTRATOR_KEY
BLOG_ADMIN_NAME=Authorized business representative
BLOG_ADMIN_ORIGIN=http://127.0.0.1:3103
BLOG_PUBLICATION_APPROVED=false
SEARCH_LAUNCH_APPROVED=false
SEARCH_INDEXING_APPROVED=false
CONTENT_PUBLICATION_APPROVED=false
# Acceptance harness only; not required by the production application:
CMS_TEST_PROJECT_REF=REPLACE_PROJECT_REF
SUPABASE_PUBLISHABLE_KEY=REPLACE_WITH_DEVELOPMENT_PUBLISHABLE_KEY
```

Leave `SUPABASE_SERVICE_ROLE_KEY` unset when using the preferred modern secret. No SUPABASE secret or administrator key may have a `NEXT_PUBLIC_` prefix. Do not print environment files, headers or connection strings in diagnostic logs.

## 5. Images

No Supabase Storage bucket is needed: the editor associates existing approved local WebP images. All eight drafts already select one, and these assets retain the existing website delivery/design. New articles can reuse those images without a code deployment. A new local image file needs a later authorized release. Uploading remote images is not implemented; do not create a public bucket or expect arbitrary Storage URLs to work with the current image validation/CSP. A future upload feature would require its own MIME/size/permission/CDN review. No storage charge or paid image transformation is activated here.

## 6. Real development acceptance

After the owner has populated `.env.local` and applied the migration:

```powershell
node --env-file=.env.local --conditions=react-server scripts/verify-live-cms.mjs
```

The harness requires `CMS_ENVIRONMENT=development`, the exact matching project reference, a server secret and the development publishable key. It creates only uniquely named synthetic records, checks 30 draft creates, a bilingual edit, draft privacy, seven/thirty daily queues, due retrieval, withdrawal, stale revisions and anonymous denial. It restores the original content with a revision guard. The revision number advances; concurrent edits cause a conflict rather than an overwrite. Use an isolated project and do not edit during this test. If cleanup reports a conflict, remove only its `cms-acceptance-...` records after inspecting current content. Original articles are never approved by this harness.

Its current result is **NOT RUN: credentials unavailable**, saved in `verification/seo-2026-12-15/live-cms-acceptance.json`. Node-level database tests do not exercise Next's cache or browser cookies. Complete the HTTP/UI/cache matrix in `cms-live-integration-checklist.csv` and `browser-runtime-testing-instructions.md` after the authorized representative starts a permitted local server. No server startup bypass is authorized or attempted.

## 7. Prepare future Netlify configuration — do not deploy

Prepare these values in a private owner worksheet first; do not trigger a deployment now. In the future site's environment-variable settings, use separate context values. Select Functions/runtime scope for server secrets; if the plan lacks fine-grained scope, keep them server-named and out of client code. Never put secrets in `next.config.ts`'s `env` object, which can bundle values. [Netlify scopes](https://docs.netlify.com/build/environment-variables/overview/).

| Variable | Future production value | Scope / notes |
|---|---|---|
| NEXT_PUBLIC_SITE_URL | https://onsiteitdesk.com | Build and runtime, nonsecret |
| CMS_PROVIDER | supabase | Build and runtime |
| SUPABASE_URL | Owner-approved production project URL | Runtime; not the development target by accident |
| SUPABASE_SECRET_KEY | Dedicated production backend secret | Sensitive, Functions/runtime only |
| BLOG_ADMIN_ENABLED | true only after admin acceptance | Runtime |
| BLOG_ADMIN_SECRET | Separate generated production administrator key | Sensitive, Functions/runtime only |
| BLOG_ADMIN_NAME | Authorized reviewer | Runtime |
| BLOG_ADMIN_ORIGIN | https://onsiteitdesk.com | Runtime; no localhost value in production |
| BLOG_PUBLICATION_APPROVED | false until content/integration release approval | Build and runtime; service rendering depends on build-time gate |
| SEARCH_LAUNCH_APPROVED / SEARCH_INDEXING_APPROVED / CONTENT_PUBLICATION_APPROVED | false until explicit search/content release approval | Build; preserve all existing indexing safeguards |

Do not copy development test flags/publishable keys into production unless separately needed. Netlify supplies NETLIFY/CONTEXT; do not impersonate a production context during local tests. Untrusted/preview builds must not inherit production secrets; use no CMS or a separate development context with publication/indexing disabled. Existing email/origin/security settings remain unchanged. The two-project Free allowance applies across organizations where the person is Owner or Administrator; it can accommodate a separate development and future production project only if the account is eligible and has capacity; production provisioning remains an owner action.

Initial code/environment setup is part of the one later approved release. Netlify environment changes can require a new deploy to take effect; prepare them before that release. Routine article text, metadata, categories, schedule and existing-image associations are database changes and require **no GitHub push or production deployment** once the live integration has passed acceptance. Actual deployed update/cache behavior remains unverified here. [Netlify runtime environment behavior](https://docs.netlify.com/build/functions/environment-variables/).

## 8. Limits and operating budget

Current Free: USD0 subscription, 500MB database, 1GB file storage, 5GB uncached plus a separate 5GB cached egress allowance, 50,000 auth MAU, and two active projects; inactivity can pause a project after one week. API calls are advertised unlimited but capacity/egress still constrain usage. This app does not use Supabase Auth MAU, Storage or image transformations. No automatic Free backups/SLA is assumed. [Pricing](https://supabase.com/pricing), [egress](https://supabase.com/kb/faqs/platform/egress-cost).

Target additional subscriptions remain USD0 within limits. Monitor actual bytes/cold-cache regions and retain private exports. No paid fallback, auto recharge or artificial keepalive is configured. See `cms-cost-and-resource-report.md` for hosting-credit scenarios and the collection/egress limits. Current measured traffic/account billing are unavailable; a cost estimate is not an unlimited-free guarantee.

Free project eligibility detail: [Supabase billing documentation](https://supabase.com/docs/guides/platform/billing-on-supabase) applies the two-project limit across organizations where the account is Owner or Administrator, rather than granting two new projects for every organization. The owner must verify actual available allowance and accepted [service terms](https://supabase.com/terms) before provisioning. No commercial eligibility or account quota approval is asserted from a public pricing page alone.
