# Real development Supabase integration

Current monthly content handover: final-consolidated-release-report.md. There are now30 bilingual unscheduled drafts (eight revised plus22 new), not eight. Supabase import/read-back passed with zero approvals/schedules/public projection. New launch-relative plan supersedes earlier fixed-date proposals; current sitemap forecast is164 after all30 are approved and due. Earlier eight-record snapshots below remain historical evidence.

Latest final local acceptance: Actual owner-started Next production-mode HTTP/browser acceptance passed:12 recorded checks,15 runtime screenshots,22 additional read-only authenticated editor/article-review screenshots, zero observed JavaScript/hydration errors. The synthetic due time was15 December2026 at22:28:00 Asia/Seoul; public inclusion was first observed at22:28:00.881. Warmed EN/KO articles/hubs/category/search updated without a rebuild/restart/deployment; editor withdrawal returned fresh public requests to404/absence. The build ID remained unchanged. All eight originals were restored unchanged as unapproved drafts; zero synthetic records remain. Actual Netlify CDN/runtime and production XML remain post-release checks. See cms-final-acceptance-and-release-report.md. Earlier pending/failed snapshots below are historical.

15 December 2026. Development project designated by owner: `korea-it-website-dev`. No credentials or raw request headers/bodies are included in this report.

## Current result

15 December 2026 update: the owner corrected an extra trailing character in the publishable key. Fresh authentication now returns HTTP200. Real anonymous table/read-RPC/write-RPC requests return PostgreSQL permission error 42501 after valid authentication. All14 development CMS checks passed, including future-publication exclusion, exact filter boundaries, seven/thirty queues and restoration. Eight original unapproved drafts remain; no test records remain. HTTP/hydration/editor-session and actual Next/Netlify cache acceptance remain pending. See supabase-live-integration-report.md and verification/seo-2026-12-15/live-cms-acceptance.json.

The earlier invalid-key investigation below is historical. The user-identified extra trailing character was the root cause; removing it resolved authentication. The working server secret and database security were unchanged. The previously saved key-input-diagnostics.json describes the earlier rejected value, not the corrected file.

## Actual database checks completed

The owner confirmed that the combined SQL migration/import/security assertions ran successfully. A fresh authenticated server request independently confirms the CMS table and approved-content RPC now exist. The table initially contained eight unapproved drafts; the approved projection returned zero records.

Using the real development Data API, the application adapter and its normal publication filter:

1. Created thirty uniquely named synthetic bilingual drafts and retrieved them from the database.
2. Edited and verified both English and Korean titles; drafts remained absent from the public article reader.
3. Approved and scheduled seven synthetic articles, then thirty, one per day. All remained absent from the public reader while their schedules were in the future.
4. Retrieved persisted approvals and verified the publication filter excludes each article one millisecond before its due instant and includes it at the instant. This is a deterministic boundary check on real persisted records, not a claim that an HTTP server clock was advanced.
5. Confirmed future approvals also remain absent from the public sitemap builder input/output.
6. Confirmed an approval without a publication schedule remains private even when its proposed date is in the past.
7. Made one synthetic test article due and verified the real public reader retrieved it, including its content/category/image/service/engineer fields. Verified bilingual sitemap-builder eligibility and the disabled-preview safeguard.
8. Saved that test article back to draft and verified withdrawal from the real public reader.
9. Verified stale-revision writes are rejected by the actual database RPC.
10. Restored the original snapshot with a revision guard. A fresh read confirms eight unapproved original drafts, zero remaining test records, and publication/admin flags still disabled in `.env.local`. Database revision numbers advance normally during testing.

There are fourteen recorded check entries including restoration in `verification/seo-2026-12-15/live-cms-acceptance.json`. These are real database tests, not mocked network calls. No original article was approved or published. Synthetic due-content tests used only the separate development database; no production website was connected or deployed.

## Historical investigation before the trailing-character correction

Latest owner-supplied-value investigation: an in-memory SHA-256 comparison confirms the supplied value matches the parsed local value; neither value nor its fingerprint was retained in evidence. The canonical file is `D:\Bhai Muzahir Website\.env.local`. The separately typed path `D:\Bhai Muzahir Website.env.local` does not exist. File bytes round-trip as UTF-8, with no BOM or NUL bytes; the parsed key is printable ASCII with no surrounding whitespace. See `verification/seo-2026-12-15/key-input-diagnostics.json`.

The actual native Request objects sent to Supabase were inspected without printing header values. Their only explicitly supplied header is `apikey`, exactly matching the loaded value; Authorization is absent, the origin matches the configured project, and redirects are rejected. Both `/auth/v1/health` and CMS table/RPC endpoints return the same Invalid API key response. The publishable key was not tested using the OpenAPI root, which officially rejects publishable keys by design. Fresh server-secret requests still succeed. The URL/reference comparison establishes local consistency; it cannot independently establish the dashboard display name or ownership of an opaque rejected key.

Confirmed failure layer: project API-key authentication, before database authorization. The precise dashboard-side cause (revocation, disabled key, wrong project, or a Supabase key-registration fault) is not distinguishable from this response. There is no authorized management-session access locally to inspect the project's key inventory. The working server secret grants database access, not Management API key-inventory access. Required correction: establish an active matching key in that project's key inventory; if the existing exact value is confirmed active and matching, use Supabase support to investigate gateway/key registration with the sanitized endpoint/status evidence. Re-entering the same rejected value alone cannot fix it. Keep the server secret and RLS unchanged. [Official key retrieval and header guidance](https://supabase.com/docs/guides/getting-started/api-keys).

Local lint, publication rules, import/batch scheduling and editorial workflow checks pass. Syntax and whitespace checks pass. No additional database mutations were needed after successful restoration.

The updated key is still rejected by Supabase with **HTTP401, Invalid API key** on both the Auth health and table endpoints. The server secret authenticates successfully against the same configured HTTPS project origin.

Checked without displaying any credential:

- Reloaded `.env.local` directly using Node's environment-file parser in a new process. The test loader overrides inherited CMS values with current file values.
- Found no duplicate environment-variable definitions, no inherited Supabase overrides and no additional active environment files besides `.env.local` (`.env.example` is only a template).
- Confirmed the project URL has the expected HTTPS Supabase format and matches the development test reference.
- Confirmed the publishable field has the modern prefix and legal characters, with no surrounding whitespace, masking, placeholder text, duplicated prefix or obviously short value. It is not the server secret.
- Confirmed no Supabase SDK is installed or used. The adapter uses native server-side fetch with the documented `apikey` header. An outdated SDK therefore cannot explain this response. [Official key/header guidance](https://supabase.com/docs/guides/getting-started/api-keys).

The error is returned by project authentication before database permissions are evaluated. Available Data API access cannot reveal whether this opaque key is from another project, revoked or otherwise not the active value. **URL/publishable-key association remains unverified**, rather than being inferred from its prefix. Only the dashboard can establish the active key's association; no management credentials have been requested or exposed.

The owner should compare the development project's Connect URL privately with `SUPABASE_URL`, verify the publishable key is active in that exact project, and use its full Copy value in `.env.local`. If needed, create a fresh publishable key through the existing project's supported key controls. Leave the working server secret unchanged. Never send either value through chat.

## Security and runtime limits

The harness was tightened so an invalid-key401 **cannot** be counted as successful RLS/anonymous-permission validation. The valid-key authentication check must pass before table/read-RPC/write-RPC permission denials can qualify. Anonymous table/read-RPC/write-RPC permission testing now passes with the corrected key; HTTP administrator-session tests remain pending. The owner's successful SQL assertion receipt is recorded separately from independently observed API results; authenticated-role catalog grants were not directly queried through a SQL connection.

No local server startup was retried through another command or process wrapper. HTTP route/hydration/editor-cookie tests and actual Next/Netlify cache invalidation remain pending the permitted owner-started preview. Native Node fetch tests do not exercise Next's data cache. Existing local profile/content/pricing/SEO work is preserved.

The accepted architecture stores routine content edits and schedules in Supabase, so article changes need no GitHub push or production deployment after the CMS is released and runtime acceptance passes. No production update is claimed from this development test.

Evidence: `supabase-connection-preflight.json`, `live-cms-acceptance.json` and `live-cms-restoration.json` under `verification/seo-2026-12-15/`. `.env.local` was read only during this batch; the server secret was not changed. Nothing was committed, pushed, deployed or purchased.
