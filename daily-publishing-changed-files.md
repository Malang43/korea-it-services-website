# Daily publishing — changed files and consolidated candidate

This scheduling task changes/adds these source/configuration files:

- [src/components/editorial/editorial.css](src/components/editorial/editorial.css)
- [content/editorial-config.json](content/editorial-config.json)
- [src/content/blog-launch-sequence.json](src/content/blog-launch-sequence.json)
- [src/lib/publication-calendar.ts](src/lib/publication-calendar.ts)
- [src/lib/editorial-workflow.ts](src/lib/editorial-workflow.ts)
- [src/app/api/editorial/articles/route.ts](src/app/api/editorial/articles/route.ts)
- [src/components/editorial/blog-manager.tsx](src/components/editorial/blog-manager.tsx)
- [src/components/editorial/article-paragraph.tsx](src/components/editorial/article-paragraph.tsx)
- [src/components/koreatech/blog-pages.tsx](src/components/koreatech/blog-pages.tsx)
- [src/content/blog-images.ts](src/content/blog-images.ts)
- [scripts/activate-approved-blog-release.mjs](scripts/activate-approved-blog-release.mjs)
- [scripts/prepare-daily-launch-calendar.mjs](scripts/prepare-daily-launch-calendar.mjs)
- [scripts/prepare-release-calendar.mjs](scripts/prepare-release-calendar.mjs)
- [scripts/prepare-twice-weekly-calendar.mjs](scripts/prepare-twice-weekly-calendar.mjs)
- [scripts/verify-daily-launch.mjs](scripts/verify-daily-launch.mjs)
- [scripts/verify-daily-editorial-browser.mjs](scripts/verify-daily-editorial-browser.mjs)
- [scripts/verify-publication-calendar.mjs](scripts/verify-publication-calendar.mjs)
- [scripts/verify-editorial-workflow.mjs](scripts/verify-editorial-workflow.mjs)
- [scripts/verify-editorial-handlers.mjs](scripts/verify-editorial-handlers.mjs)
- [scripts/verify-scheduled-publication-http.mjs](scripts/verify-scheduled-publication-http.mjs)
- [scripts/audit-daily-editorial-readiness.mjs](scripts/audit-daily-editorial-readiness.mjs)

Calendars, release reports and historical-workflow notices:

- [final-blog-publishing-strategy.md](final-blog-publishing-strategy.md)
- [daily-30-day-editorial-calendar.md](daily-30-day-editorial-calendar.md)
- [final-release-30-day-calendar.csv](final-release-30-day-calendar.csv)
- [revised-blog-editorial-calendar.csv](revised-blog-editorial-calendar.csv)
- [continuing-blog-publication-slots.csv](continuing-blog-publication-slots.csv)
- [daily-blog-activation-review.json](daily-blog-activation-review.json)
- [daily-blog-editorial-readiness.csv](daily-blog-editorial-readiness.csv)
- [daily-publishing-release-notes.md](daily-publishing-release-notes.md)
- [daily-publishing-testing-report.md](daily-publishing-testing-report.md)
- [daily-publishing-changed-files.md](daily-publishing-changed-files.md)
- [authorized-production-blog-settings.json](authorized-production-blog-settings.json)
- [provisional-15-week-editorial-calendar.md](provisional-15-week-editorial-calendar.md)
- [authorized-production-release-status.md](authorized-production-release-status.md)
- [final-production-release-preparation.md](final-production-release-preparation.md)
- [final-release-owner-actions.md](final-release-owner-actions.md)
- [blog-automation-user-guide.md](blog-automation-user-guide.md)
- [final-consolidated-release-checklist.md](final-consolidated-release-checklist.md)
- [final-consolidated-release-report.md](final-consolidated-release-report.md)
- [final-release-approval.md](final-release-approval.md)
- [consolidated-release-approval.md](consolidated-release-approval.md)

[The new consolidated patch](blog-daily-launch-consolidated-source.patch) is based on `9b8d87a` and contains 103 current source/asset/document files. It includes the prior Phase 2 and image changes so the owner can review one future release. Earlier patches remain historical and should not be applied on top of this newer combined patch. It includes safe pre-generated WebPs and the scheduling configuration, but excludes original/private photographs, article bodies, environment files, credentials and local verification evidence. It does not alter the real Git index or create a commit.

Approved article bodies, slugs, sequence, identities and pricing are unchanged. All real CMS records, approvals and schedules remain untouched. New history data is only created by a later authorized CMS mutation; it cannot reconstruct publication events that were never recorded in an older system. Existing published/scheduled records are never silently migrated into a fresh launch.

Local ignored evidence and tooling are under `verification/daily-publishing/`. Three administrator screenshots are synthetic local review evidence. No deployment or activation is authorized by this package.
