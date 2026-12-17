15 December 2026 update: the owner corrected an extra trailing character in the publishable key. Fresh authentication now returns HTTP200. Real anonymous table/read-RPC/write-RPC requests return PostgreSQL permission error 42501 after valid authentication. All14 development CMS checks passed, including future-publication exclusion, exact filter boundaries, seven/thirty queues and restoration. Eight original unapproved drafts remain; no test records remain. HTTP/hydration/editor-session and actual Next/Netlify cache acceptance remain pending. See supabase-live-integration-report.md and verification/seo-2026-12-15/live-cms-acceptance.json.

The report below retains earlier investigation snapshots.

Latest update: the owner has run the SQL successfully, and real server-side CMS tests now pass. The publishable key remains rejected after fresh-file/cache/duplicate/format investigation. Current findings are in supabase-live-integration-report.md; the report below is the earlier pre-migration snapshot.

# Development connection status

15 December 2026. Project designated by owner: `korea-it-website-dev`.

The credentials in ignored `.env.local` were loaded without displaying their values. The missing `CMS_TEST_PROJECT_REF` was derived from the configured development URL and saved privately. Git still ignores the file, and it is untracked. No credentials, headers or raw API response bodies were retained in reports.

| Check | Observed result |
|---|---|
| Configured HTTPS Supabase origin / development flag | Valid |
| Server-secret authenticated Data API | HTTP200 |
| Required CMS table | HTTP404, PGRST205 (not found) |
| Required approved-content RPC | HTTP404, PGRST202 (not found) |
| Publishable-key health and Data API authentication | HTTP401; Data API identifies Invalid API key |
| Schema migration, draft import and RLS assertions | Not executed remotely |
| Real database CRUD, scheduling and security acceptance | Pending schema and corrected publishable key |

Only read-only requests were made to the configured Supabase project. No credentials were sent to unrelated services. No database rows were written, articles approved, services purchased or deployment triggered.

## Necessary owner steps

1. Open Supabase, select **korea-it-website-dev**, then **SQL Editor**.
2. Open the prepared local file `verification/cms/development-setup.sql`, copy its SQL into a new query, review the selected project, and run once. It wraps the existing baseline migration, eight unapproved draft import, RLS/grant assertions and draft-only check in one transaction. It refuses to replace a populated/modified store. No credentials are embedded in the SQL.
3. In the same project's **Settings > API Keys**, copy its publishable key into `SUPABASE_PUBLISHABLE_KEY` in `.env.local`. The current value is rejected; the working server-secret field should remain unchanged. Do not paste any key into chat.
4. Confirm that SQL completed and the local field is corrected, or provide only the nonsecret SQL error. The agent can then run the guarded development CRUD/permission harness. Actual Next/Netlify cache and HTTP/hydration checks remain separate.

The available server secret authenticates the Data API. No management SQL access token, direct PostgreSQL connection or SQL execution tool is configured, so table/function creation cannot be performed through the available connection. This is an access limitation, not a request for a new deployment or paid service. The prepared SQL Editor step avoids requesting a broader privileged credential.

Sanitized evidence: `verification/seo-2026-12-15/supabase-connection-preflight.json` and `live-cms-acceptance.json`. Missing-table404 responses are not evidence that RLS is correctly configured; no such claim is made.
