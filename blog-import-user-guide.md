# Importing and scheduling the bilingual blog

Local administrator: **http://127.0.0.1:3103/admin/blog/** on the owner-started preview. Sign in using the separate `BLOG_ADMIN_SECRET` from the ignored local environment file, not a Supabase key. Production management uses the corresponding HTTPS URL only after the approved consolidated release. No paid AI generation or monthly subscription is required by this import workflow.

## This month's import is already complete

The development database now contains30 unscheduled drafts: eight revised records retain their existing slugs and22 are new. All fields were read back and matched. The server-only approved projection returned zero. The guarded import used the existing application validation and a single revision-checked write, after backing up the original eight to the ignored path in `verification/blog-monthly/import-acceptance.json`.

**Do not import `30-bilingual-articles.json` again into this populated store.** The normal dashboard importer creates new records only and rejects duplicate slugs atomically. Use Edit for these existing30. `scripts/import-monthly-blog.mjs` is a completed one-time guarded migration; its receipt prevents accidental replay. Do not delete that guard to force an overwrite.

## Import format

`blog-import-example.json` is a complete single-article example with a replacement slug. It is not an outline. The same shape is also in `verification/editorial-review/import-template.json`. For future articles, ask the writing tool to return `{ "articles": [ ... ] }` as UTF-8 JSON, without Markdown fences. Arrays of article objects are also accepted by the interface.

| Field | Required structure for this editorial package |
|---|---|
| `slug` | Unique lowercase words separated by hyphens; maximum100 characters; preserve existing identities when editing |
| `category`, `author` | Useful category and accurate editorial attribution; no unapproved named author |
| `image` | Existing approved local path under `/images/`, not an arbitrary remote upload URL |
| `en`, `ko` | Complete translation objects, each with `title`, `description`, `seoTitle`, `metaDescription`, `primaryKeyword`, `secondaryKeywords`, `imageAlt`, and `sections` |
| Translation `sections` | At least3 complete `{ "heading": "…", "paragraphs": ["…"] }` objects; plain text with optional safe internal-link markup |
| `services` | Array of actual existing service slugs, without the `services/` prefix |
| `engineers` | Array of relevant approved engineer IDs; linking is not authorship or certification |
| `sources` | Genuine `{ "title": "…", "url": "https://…" }` references; distinguish company terms from independent technical evidence |
| `status` | `draft`; all imported approval claims are removed regardless of the supplied value |
| `publishAt` | Empty string for an unscheduled draft; do not fabricate a date to satisfy a template |
| `updatedAt` | Actual ISO timestamp with an explicit offset or Z |

SEO fields and image alt are optional for some retained legacy records in the runtime model, but required by this month's editorial quality checks. Optional imported approval fields must be omitted; they cannot authorize publication. A valid explicit proposed `publishAt` may be stored for a draft, but never publishes it. The queue operation computes the actual approved date. Other arbitrary fields, HTML and custom rendering code are not supported features.

## Future monthly batch

1. Reuse `monthly-blog-generation-prompt.md`, the current approved references and `blog-import-example.json`. Prepare complete articles and verify sources, rates, technical boundaries, Korean readability and unique intents before import.
2. Save a UTF-8 JSON file of1–30 new articles under1.9MB. The current pretty30-article file is approximately433KB. Split oversized batches; do not weaken request-size limits.
3. In **Import prepared articles**, choose **Article JSON file**. The server validates the whole batch and saves new private drafts atomically. A duplicate slug or invalid reference rejects the batch rather than overwriting an existing record. If these are revisions, use Edit instead.
4. Preview both languages. Review metadata, image alt, references, contextual links and actual engineer/service relevance. Existing library images are illustrative; do not present them as customer project evidence. No image upload service was added.
5. Select reviewed articles in the desired order. **Select first seven drafts** or **Select all drafts** uses the current displayed order; **Clear selection** changes no content. Selection alone never approves or schedules. **Approve selected without scheduling** keeps them private indefinitely. To schedule an individual, select just one. For seven/thirty, select that many reviewed records, set a future **First publication date**, **Asia/Seoul**, **09:00**, then choose **Approve and schedule one per day**. Invalid records, past instants and occupied days are rejected.
6. Anchor the first publication to the actual approved launch. If launch occurs after09:00 Seoul, choose the next approved future daily slot. `article-publication-schedule.csv` gives offsets, not active dates. English and Korean belong to one record and become eligible together.
7. To reschedule, select the record(s), enter a new valid future date/time and approve the revised queue. **Save schedule defaults** alone does not move existing dates. To withdraw, Edit and **Save as draft / withdraw publication**; saving any content edit also withdraws approval. Review and schedule it again when ready.
8. On a conflict, reload and reconcile rather than overwriting another change. Keep private exports and backups under the owner's approved process. Sign out after review. Never send credentials, private customer evidence or the environment file to a writing tool.

## Publication and caching

The existing server-only approved projection is cached for900 seconds. The due-time/integrity filter runs after retrieval on each fresh dynamic request, so preapproved future content can become eligible without a timer or a daily build. Application mutations expire the shared tag with blocking revalidation. Earlier local HTTP tests verified timed publication and immediate withdrawal without rebuilding; they are retained rather than repeated for this content-only import.

Direct database edits bypass application invalidation and are not the routine editorial method. They can remain stale until delivery-cache refresh, with a stale refresh request possible. Already delivered pages and browser history cannot be recalled. Actual Netlify CDN/runtime behavior and production XML must be checked after the later authorized release; no exact real-time availability promise is made. New code, bundled images or build-time configuration still need an approved release, while routine accepted CMS content changes do not.
