# Daily publishing release notes

Local candidate, 17 December 2026. Pending owner calendar review and separate deployment/activation authorization.

The former Tuesday/Friday launch is replaced with thirty consecutive daily topics, then Tuesday/Friday continuation, always 09:00 Asia/Seoul and EN/KO together. Proposed dates: 18 December 2026–16 January 2027; next slots 19 and 22 January. Actual release timing can move these dates forward and requires renewed calendar review.

Changed architecture:

- `src/lib/publication-calendar.ts`: explicit-zone validation, release/activation anchors, daily-30 generator, continuing weekdays and derived phase.
- `src/content/blog-launch-sequence.json`: unchanged agreed thirty-topic order.
- `src/lib/editorial-workflow.ts`: atomic launch approval, named reviews, fixed timestamps, no duplicate/republication, collision checks and preserved publication history.
- `src/app/api/editorial/articles/route.ts`: protected activation action, reviewed-date validation, CAS revision writes, idempotent retries, immutable launch defaults and history. Existing authentication/origin/production-target protections remain.
- `src/components/editorial/blog-manager.tsx`: private dated calendar, independent review fields, activation confirmation, continuing queue and history display.
- `content/editorial-config.json`: staged policy and requested earliest activation; production remains unactivated.
- `scripts/activate-approved-blog-release.mjs`: requires a separately owner-approved calendar and verified deployment receipt before production actions. Not executed.
- `scripts/prepare-daily-launch-calendar.mjs`: local dated calendar/continuing-slot/review-record generator. Legacy generators forward to this policy or reject obsolete arguments.
- Blog image rendering/registry: title attributes and reuse of the existing safe supplied-photo library; approved content/image assignments stay unchanged.

No new database schema, background service, paid scheduler or per-article deployment is needed. The existing Supabase JSONB payload stores the new optional launch/history data, and its revision-checked save RPC remains unchanged. Existing approved/due visibility, no-store reads, RSS and dynamic sitemap are retained.

Remaining dependencies:

1. Owner reviews the proposed calendar and consolidated candidate.
2. Actual successful release receipt/commit/timestamp, under separate release approval.
3. Verified named independent language/technical review evidence and explicit calendar/activation approval.
4. Future production readback confirms there are no conflicting previously published/scheduled records; conflicts are never overwritten.
5. Additional reviewed bilingual topics for Tuesday/Friday slots after the first thirty.
6. Live first-slot/RSS/sitemap/CDN verification after separately authorized release and activation.

The owner's requested start is recorded; **no actual CMS activation, article approval or production schedule was written**. The new activation review JSON has `ownerApproved:false`. No environment, DNS, hosting, credit purchase, push or deployment action occurred. Existing image/Phase 2 owner-review conditions remain applicable.

If the requested first slot has elapsed at activation, obtain an updated owner-approved earliest activation instant and regenerate the dated calendar. Reusing an elapsed December 18 target is rejected; reviewed calendars are not silently shifted or backdated.
