# Pending browser runtime acceptance

Latest final local acceptance: Actual owner-started Next production-mode HTTP/browser acceptance passed:12 recorded checks,15 runtime screenshots,22 additional read-only authenticated editor/article-review screenshots, zero observed JavaScript/hydration errors. The synthetic due time was15 December2026 at22:28:00 Asia/Seoul; public inclusion was first observed at22:28:00.881. Warmed EN/KO articles/hubs/category/search updated without a rebuild/restart/deployment; editor withdrawal returned fresh public requests to404/absence. The build ID remained unchanged. All eight originals were restored unchanged as unapproved drafts; zero synthetic records remain. Actual Netlify CDN/runtime and production XML remain post-release checks. See cms-final-acceptance-and-release-report.md. Earlier pending/failed snapshots below are historical.

Current15 December2026 status: the real development database and14 CMS/provider/anonymous-permission checks are complete. The owner has started the permitted local production-mode preview at `http://127.0.0.1:3103`; no server was launched by the agent. Use `node --conditions=react-server scripts/verify-cms-browser.mjs` to connect to that already-running preview. This actual-interface harness saves its final runtime results and masked screenshots under `verification/seo-2026-12-15/cms-browser/`, restores disposable data, and never starts a server. See `cms-administrator-acceptance-guide.md` for sign-in and content operations. The earlier unconfigured/mock instructions below are historical reference, not instructions to replace the working configuration.

Latest handover: real development database setup is in `supabase-setup-and-migrations.md`; it remains unconfigured here. The commands below are for an authorized owner in a terminal where server startup is permitted. The agent has not retried or bypassed the prior denial. `verify-seo-browser.cjs` now checks page JavaScript and React hydration errors as well as the existing layout/pricing/search flow, and refuses non-loopback targets. It has **not** been run successfully against a new HTTP session.

Automatic execution approval review rejected these exact prior commands with `blocked by policy` and no further stated reason:

```powershell
$env:NEXT_PUBLIC_SITE_URL='https://onsiteitdesk.com'; $env:CMS_PROVIDER='mock'; $env:CMS_MOCK_FILE='verification/blog-preview-fixture.json'; $env:BLOG_PUBLICATION_APPROVED='true'; npm.cmd run start -- --port 3102
$env:NEXT_PUBLIC_SITE_URL='https://onsiteitdesk.com'; npm.cmd run start -- --hostname 127.0.0.1 --port 3103
```

They were not retried through wrappers, alternate process launchers or another shell. No local preview server is currently provided by this batch. The earlier 500 responses occurred with the required production site origin missing at runtime; that configuration error is separate from Gemini accessibility and separate from the subsequent execution-policy rejection.

First configure the private administrator key in ignored `.env.local` using supabase-setup-and-migrations.md. An authorized owner may run the following manually in their normal terminal. This is an owner acceptance procedure, not an agent bypass. Do not run it in an execution environment that still denies server startup.

```powershell
Set-Location -LiteralPath 'D:\Bhai Muzahir Website'
$env:NEXT_PUBLIC_SITE_URL='https://onsiteitdesk.com'
$env:CMS_PROVIDER='mock'
$env:BLOG_ADMIN_ENABLED='true'
$env:BLOG_ADMIN_NAME='Authorized local reviewer'
# Put the generated administrator key in ignored .env.local; do not echo it.
Remove-Item Env:BLOG_ADMIN_SECRET -ErrorAction SilentlyContinue
$env:BLOG_ADMIN_ORIGIN='http://127.0.0.1:3103'
$env:BLOG_PUBLICATION_APPROVED='true'
Remove-Item Env:CMS_MOCK_FILE -ErrorAction SilentlyContinue
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1 --port 3103
```

The local blog flag allows synthetic local acceptance only; no production gate is changed. Do not approve the real eight drafts just to test. Create a disposable article for administrator checks. Stop with Ctrl+C. Clear the terminal environment/key afterwards. Preserve/export any existing mock store before using isolated persistence tests.

Visit http://127.0.0.1:3103/admin/blog/ and verify login, logout, disabled/unauthorized states, create/edit bilingual drafts, keyboard access, unsaved previews, metadata, approved image selection, references and conflict handling. Verify an incomplete translation saves privately but cannot be approved. Check approval-only privacy; batch scheduling at 09:00 Seoul; due-time display; edit withdrawal; and refresh behavior across two tabs. The browser receives no server service-role key.

For the existing pricing flow, verify L2/full day USD472 and two engineers/two days USD1888. Add two total extra hours per engineer: USD2124. Verify proposed package labels, pending travel/weekend surcharges, quotation duration18 and notes for two days; check preferred-engineer booking and mocked acknowledgements. Do not send real inquiry emails.

For published synthetic article layout only, use `node scripts/prepare-blog-preview.mjs` then set CMS_MOCK_FILE to verification/blog-preview-fixture.json before restarting the local server. This fixture contains simulated approvals; it is never production content. Clear that variable to resume administrator store testing. In a second terminal set AUDIT_BASE=http://127.0.0.1:3103 and run `node scripts/verify-seo-browser.cjs`; consult that script's required local browser paths. Inspect EN/KO blog search, categories, article links, mobile overflow, console/hydration errors and accessibility. Real account/cache tests additionally require the authorized private Supabase integration.

Offline saved-file layouts are separate evidence: `verification/seo-2026-12-15/offline-browser/gallery.html` and results.json. They cannot establish HTTP status handling, live React hydration, login cookie transport, real CMS SQL permissions or Netlify cache behavior. Final runtime acceptance remains pending until these checks actually finish.

## Exact synthetic HTTP acceptance commands

Use this separate mode for the public page harness, which expects eight synthetic published articles. It does not approve the source drafts or use a real database. Keep the previous terminal's server stopped before starting a new mode.

Terminal A, from the repository root:

```powershell
Set-Location -LiteralPath 'D:\Bhai Muzahir Website'
node scripts/prepare-blog-preview.mjs
$env:NEXT_PUBLIC_SITE_URL='https://onsiteitdesk.com'
$env:CMS_PROVIDER='mock'
$env:CMS_MOCK_FILE='verification/blog-preview-fixture.json'
$env:BLOG_PUBLICATION_APPROVED='true'
$env:SEARCH_LAUNCH_APPROVED='false'
$env:SEARCH_INDEXING_APPROVED='false'
$env:CONTENT_PUBLICATION_APPROVED='false'
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1 --port 3103
```

Terminal B:

```powershell
Set-Location -LiteralPath 'D:\Bhai Muzahir Website'
$env:AUDIT_BASE='http://127.0.0.1:3103'
node scripts/verify-seo-browser.cjs
```

The existing optional browser dependencies must be available under `$env:TEMP/oit-browser/node_modules`, and Chromium under the path documented in that script. No dependency installation is performed by this command. Success requires all requested HTTP200 responses, mobile/desktop layouts, pricing-to-quotation state, article search, no page JavaScript errors and no recorded hydration errors. Evidence is saved in `verification/seo-2026-12-15/browser/`. Passing this mode alone does not prove CMS authentication, database RLS or Netlify cache behavior.

## Development database and administrator acceptance

1. Stop Terminal A with Ctrl+C. Keep the real eight source/database articles as drafts. Complete `.env.local` and development schema setup first.
2. In a fresh terminal, remove the synthetic overrides before reading the private local configuration:

```powershell
Set-Location -LiteralPath 'D:\Bhai Muzahir Website'
Remove-Item Env:CMS_PROVIDER -ErrorAction SilentlyContinue
Remove-Item Env:CMS_MOCK_FILE -ErrorAction SilentlyContinue
Remove-Item Env:BLOG_ADMIN_SECRET -ErrorAction SilentlyContinue
Remove-Item Env:BLOG_ADMIN_ORIGIN -ErrorAction SilentlyContinue
node --env-file=.env.local --conditions=react-server scripts/verify-live-cms.mjs
```

3. For the owner-started development UI, use the same fresh terminal and `.env.local` with `CMS_PROVIDER=supabase`, the exact development project, a generated administrator key and `BLOG_ADMIN_ORIGIN=http://127.0.0.1:3103`. Next reads `.env.local`; do not display its contents. Set `$env:NEXT_PUBLIC_SITE_URL='https://onsiteitdesk.com'` and `$env:BLOG_PUBLICATION_APPROVED='true'` for an isolated synthetic publication/cache test, then run `npm.cmd run build` and `npm.cmd run start -- --hostname 127.0.0.1 --port 3103`. Search/index flags stay false. If you are only reviewing real drafts, keep publication false instead.
4. At `/admin/blog/`, verify wrong-key denial, valid login, unauthenticated administrative GET401, cross-origin write403, import (seven/thirty synthetic records), bilingual edits, incomplete draft saving, private preview, approved image choices, source/reference validation and two-tab revision conflicts. No database secret may appear in the page source, responses or browser storage. Sign out and verify protected requests fail again.
5. Review/schedule only disposable development articles. To test a due boundary, save one with a valid review, set a future local minute through the UI, verify404/absence before it, then200/presence on/after it. Record UTC and Seoul timestamps. Verify category/search results, the relevant service/profile links and image200. Do not change system time or approve the real source drafts for this test.
6. Warm an article/hub/service view; edit/save the disposable article as draft through the UI, then make fresh requests. Verify the public article becomes404 and disappears from hub/search/service links after the application's blocking tag invalidation. Save the network responses and timings. This real Next cache test is separate from mocked `revalidateTag` assertions. Check both translations and a new browser context, rather than relying on a previously delivered page.
7. Local/preview `/sitemap.xml` is deliberately empty under the production-only indexing gate. Verify that safeguard locally. The real-data sitemap-builder assertion is in the database harness; inclusion at the deployed XML URL remains a later approved production-context acceptance check. Do not spoof NETLIFY/CONTEXT or relax indexing/training controls to make a local sitemap look live.
8. Record results against every row of `cms-live-integration-checklist.csv`. Do not mark HTTP/hydration, cookies, real SQL permissions or Netlify cache as passed from offline screenshots or Node tests. Export the private development store and remove only disposable test records through the owner's reviewed SQL if needed; do not reset or overwrite concurrent content.
