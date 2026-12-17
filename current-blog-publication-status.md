**Current authorization:** The owner approved all completed development, design and revised articles, production configuration, CMS import/approval/scheduling, one Git commit/push and one consolidated deployment on 17 December 2026. The final approved cadence is Tuesday/Friday 09:00 Asia/Seoul. No further general approval is required. See [production release status](authorized-production-release-status.md) for the remaining Netlify access dependency and actual execution status.

The owner has approved the Tuesday/Friday cadence at 09:00 Asia/Seoul. Final visual/editorial release approval has been received. The successful deployment timestamp is pending Netlify readiness checks. See [final-blog-publishing-strategy.md](final-blog-publishing-strategy.md) and [dated planning calendar](provisional-15-week-editorial-calendar.md).

# Current blog publication status

17 December 2026. The owner confirmed that the production launch date is not approved.

The latest read-only Supabase inspection found revision 27, 30 drafts, 60 language versions, zero approved articles and zero scheduled articles. The publication gate is off. No CMS data was changed. The existing project is the owner-designated initial production target, so local/development writes remain prohibited.

All 30 article bodies have revised local English/Korean versions and a new editorial layout. Review the [complete report](final-blog-editorial-design-refinement-report.md), [preview gallery](verification/offline-blog-previews/gallery.html) and [30-slot calendar](revised-blog-editorial-calendar.csv). The draft-only revision package is [30-bilingual-articles.json](30-bilingual-articles.json). It has not been applied to Supabase. The accepted production CMS can replace matching drafts with the reviewed package without approving or scheduling them; local production-target guards must not be bypassed.

The proposal uses Tuesday and Friday, 09:00 Asia/Seoul, with both translations together, over 15 publication weeks. Actual dates remain pending. Older daily calendars are historical proposals and are not database schedules. The first eligible slot is the first Tuesday/Friday 09:00 strictly after the future approved successful launch instant.

Publication is request-driven: the server reads Supabase without a persistent data cache, validates approval identity/digest and bilingual completeness, and exposes only due scheduled records. Blog routes, RSS and sitemap read current eligibility dynamically. An ordinary article release does not require a separate deployment once the approved integration is active. An article changing after approval requires renewed approval. Later internal article links activate only when their destination is public. There is no exact-time cron push or automatic AI generation.

Local verification passed build/TypeScript/lint, 136 viewport checks, 20 automated accessibility scans, nine browser interactions, 60 draft URL privacy checks, bilingual metadata/schema rendering and synthetic provider/scheduling tests. The final source includes the uncached provider correction and the new blog templates. Live Netlify environment variables, credits, CDN behavior and an actual production due-time boundary still need the approved deployment and authenticated hosting access. No production deployment or paid service was used.

Server-only Supabase credentials must remain private. Leave BLOG_PUBLICATION_APPROVED disabled until explicitly authorized; approval and scheduling remain separate owner actions. The local preview flag BLOG_DRAFT_REVIEW_ENABLED is not a production publication control and preview routes are unavailable on hosted environments.
