# Current blog publishing strategy — daily launch, then Tuesday/Friday

Updated 17 December 2026. This document supersedes the earlier fifteen-week Tuesday/Friday launch proposal and any older release-authorization wording. **No push, deployment, production configuration change or CMS activation is authorized by this update.** The owner must review the final calendar and separately approve activation and release.

## Requested calendar

The owner requested publication **from 18 December 2026 at 09:00 Asia/Seoul**. The proposed first phase runs daily, including weekends, through **16 January 2027**, using the existing thirty bilingual topic pairs in their agreed order. EN and KO become eligible together from the same CMS record.

The continuing phase returns to **Tuesday and Friday at 09:00 Asia/Seoul**, with the proposed next slots **19 and 22 January 2027**. All dates are 00:00 UTC / 05:00 Asia/Karachi. There are thirty topics, sixty localized versions and nine weekend publication dates in this proposal. The first thirty topics are not recycled; continuing slots need additional reviewed bilingual content.

- [Full dated EN/KO calendar](daily-30-day-editorial-calendar.md)
- [30-day CSV](final-release-30-day-calendar.csv)
- [Following Tuesday/Friday slots](continuing-blog-publication-slots.csv)
- [Owner activation-review record](daily-blog-activation-review.json), currently unapproved and unactivated
- [Editorial readiness and references](daily-blog-editorial-readiness.csv)
- [Release notes](daily-publishing-release-notes.md) and [testing](daily-publishing-testing-report.md)

## Release and activation rule

The first slot must be strictly after the actual successful production release, on or after the owner's approved earliest activation instant, and still future when activation is performed. A release completed before 18 December at 09:00 KST can use that slot if activation also finishes in time. Release at or after that instant moves the first possible slot to a later day. An elapsed slot is rejected, with no backdating or catch-up batch. Recalculate the dates and obtain owner review of the changed calendar.

The actual release timestamp does not yet exist for this candidate. The dated calendar therefore assumes release before the requested first slot; it is a concrete proposal, not a claim that production is scheduled. Choosing 18 December as the target is not deployment authorization.

## CMS scheduling and publication

The shared calendar generator defines daily slots 1–30, then only Tuesday/Friday slots. The private manager has a dedicated launch workflow, displays all thirty dates, records actual release/earliest activation, named English/Korean/technical reviews and owner calendar confirmation, and preserves the topic order in `src/content/blog-launch-sequence.json`. The continuing queue cannot insert extra topics into the first thirty-day period or reschedule published/already scheduled records.

Launch metadata remains in the existing CMS JSON payload. The daily period is derived from its recorded first date; no timer needs to rewrite the schedule on day 31. Defaults remain Tuesday/Friday for continuing articles, independently of the thirty fixed launch slots. Saving defaults cannot erase or restart the launch. Repeating the identical activation is idempotent; conflicting dates or order are rejected.

Publication is request-driven. An intact approval digest, complete EN/KO translations, a scheduled publication state and a due timestamp are required. The stored record is not copied into a second language queue. Dynamic blog pages/listings, RSS and sitemap read current eligibility; Supabase reads use no-store and React caching is scoped to one request. A due article appears on the next request from 09:00, without a per-article Netlify build, cron status-write, deploy hook or paid scheduler. Normal hosting/database runtime usage still applies.

The current source improvements need the separately authorized consolidated release once. After that, scheduled content does not require another deployment. Canonical URLs, paired hreflang, slugs, article/organization schema, RSS GUIDs and source publication timestamps are preserved. Search-publication gates stay closed locally; sitemap inclusion is contingent on the existing owner-approved indexing settings.

## Editorial and image quality

All thirty approved article bodies, metadata, references and ordering are byte-for-byte unchanged in the local content packages. This scheduling task does not generate filler or invent experience, sources or reviewer identities. Automated checks cover sixty complete translations, topic/paragraph duplication, existing service/profile/article destinations and retained technical references. 250 contextual link occurrences and 17 distinct reference URLs are recorded in the readiness CSV.

Seventeen topic records already use owner-supplied technical photographs. Their privacy-reviewed assets and existing paths are preserved. The eight newly reviewed infrastructure photographs are available in the CMS image picker, with descriptive paths, bilingual titles/alts/captions and responsive dimensions; no originals or duplicate binaries are added. Existing article hero/card and inline photographs now receive descriptive title attributes as well as their existing accurate alts. Selecting a different image through the CMS withdraws previous approval and requires a new review. Existing licensed images keep their credits. No image implies a named engineer's work history or a completed customer project.

English, Korean and technical accuracy require independent editorial judgment. Automated checks do not certify a human review. The manager and activation script require completed named review attestations before approving the launch; the prepared record deliberately leaves those identities/completion time blank. Use the existing owner-approved reviews where documented; do not invent a reviewer or date.

## Publication history and safe operation

Each accepted CMS mutation appends a private revision event with timestamp, administrator, operation and affected articles' before/after approval identity, publication state and publication instant. Previous events are retained. Once an article has been due and is later edited/withdrawn, its original publication event remains visible in history and it cannot be requeued as a new topic. Current due/already scheduled records are also protected. Existing historical calendars remain on disk as historical evidence. No SQL migration is required: the existing revision-checked JSONB payload stores launch/history metadata. No SQL was executed.

## Owner release sequence — do not execute yet

1. Review this calendar, all retained content reviews, image changes and the consolidated source diff. Confirm the actual operational release plan and separately authorize production deployment.
2. After the authorized release succeeds, record its verified receipt/commit and successful timestamp. Recalculate the calendar locally with `node scripts/prepare-daily-launch-calendar.mjs --release "ACTUAL_ISO_INSTANT" --activation "2026-12-18T09:00:00+09:00"`. The generator never writes the CMS and always produces an unapproved review record.
3. If dates/content changed, review the regenerated calendar. Record completed EN/KO/technical reviews and the owner's final calendar approval in the review record. Do not set approval fields on the owner's behalf. Verify current CMS state and preserve existing published/scheduled history; the code refuses conflicting launches.
4. Only under the separate activation authorization, use the accepted production administrator workflow. The existing release script now requires both a verified release receipt and the owner-reviewed daily calendar, validates content hash and first date before any remote mutation, and reads back all thirty timestamps/digests. It was not executed in this task. Legacy command invocations without the reviewed calendar fail closed.
5. After authorized activation, check both language URLs, RSS and sitemap immediately before/after the first real slot, then monitor daily releases and the day-31 transition. Live CDN/adapter behavior requires that future production check.

No production data was read or changed for this implementation; environment files, DNS and hosting were untouched. No GitHub push, Netlify build/deployment or purchase occurred. Work stops for owner review.
