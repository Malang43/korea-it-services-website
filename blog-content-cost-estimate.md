# Thirty-article resource and cost estimate

Measured15 December2026. No subscription, paid CMS, paid AI API, image-generation purchase, production deployment or Netlify production-credit use was activated by this work. Pricing references below are the official sources reviewed for this release preparation; the owner's actual account plan, remaining credits and usage are not available to this local audit.

## Measured content and images

| Item | Measured size/count | Consequence |
|---|---:|---|
| Complete bilingual records | 30 | One record per English/Korean pair |
| Compact draft collection | 379,101 UTF-8 bytes | Approximately0.379MB before database representation/index overhead |
| Pretty import file | 433,204 bytes | Well below the1.9MB batch limit; exact size may change with later edits |
| Illustrative approved WebP assets reused | 8 files;203,074 bytes combined | No new image purchases or Supabase Storage bucket required |
| Estimated approved collection with review fields | Approximately385,761 bytes | Planning input, not an approval or actual production response measurement |
| Editorial preview files | 60 article HTML files plus2 hubs | Local saved-file review; opening these is not Netlify-hosted traffic |

Images use the existing responsive Next Image delivery. Their network delivery still consumes hosting bandwidth. The same asset can be reused and cached across several articles;30 article assignments do not mean30 unique photographs. Images are illustrative and are not represented as completed customer projects. No new photo consent, vendor endorsement or license beyond the retained approved asset set is asserted.

## Supabase Free

Current published Free allowances include500MB database,5GB egress plus5GB cached egress,1GB file storage and2 active projects; inactive Free projects may pause after a week. The existing project remains on its current eligible free setup. Database text, JSONB representation, revisions/obsolete tuples and indexes use capacity beyond the compact file. The current eight-record backup and30-record dataset are small compared with the stated database quota, but that is not evidence of actual dashboard usage. [Official Supabase pricing](https://supabase.com/pricing).

The public server-only projection is cached900 seconds. A single continuously active cache variant/region has about2,880 expiry intervals per30 days. At the estimated0.386MB approved projection, those reads transfer roughly1.11GB/month, plus invalidations, admin reads, cold caches, other regions and retries. One hundred full private management reads add roughly0.038GB before overhead. Drafts are absent from the approved projection; before approval it currently returns an empty array. These are planning estimates, not a guaranteed request ceiling or proof that all egress qualifies as provider-cached egress.

Thirty more articles every month increases the full-collection payload even though each import file remains a separate small batch. At similar sizes,120 articles could put one cache variant near4.4GB/month before administration and additional regions. Plan per-article/paginated delivery and archive/backup policy before approaching quotas. Do not assume unlimited free delivery because raw storage remains below500MB. No paid upgrade or schema migration is activated here.

## Netlify

Standard credit-based Free currently lists300 credits/month with a hard limit shared across the team's projects. Published consumption includes15 credits per successful production deploy,20 credits/GB bandwidth,2 credits/10,000 web requests and10 credits/GB-hour Functions compute. Netlify Server is a separate3 credits/GB-hour meter and is not assumed to be this site's runtime. Existing legacy/account entitlements can differ and must be checked privately by the owner. [Official credit rules](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work/), [plans](https://www.netlify.com/pricing/).

Retaining the earlier planning assumptions—six requests and250KB delivered per view,1GB function allocation and0.25 seconds per dynamic view—gives approximately6.89 credits at1,000 monthly views or68.94 credits at10,000, before other team usage and a later15-credit consolidated release. Actual RSC navigation, image transforms, bots, cold starts, administrator traffic and CDN behavior can change those figures. At50,000 modeled views,344.72 credits before releases exceeds standard Free. No production traffic measurements or USD overage bill are inferred from this model.

Scheduling adds no daily deployment. Thirty daily production rebuilds would consume450 release credits under the standard published meter; the accepted database-backed mechanism avoids that approach. It still uses ordinary web/runtime/data requests. Local previews and the owner-run local build do not consume Netlify production credits. New code/assets eventually need the one separately approved release when sufficient credits are available.

## Monthly operating cost

The target incremental subscription cost is **USD0/month** while eligible for Free and within actual quotas. AI API cost and new CMS-image-service cost are zero because neither is activated. Existing domain, email, hosting subscription and human editorial costs remain whatever the owner already incurs; they are not assumed free. No new subscription is required to prepare another monthly batch through an existing ChatGPT/Codex workflow and import JSON.

Monitor the actual Supabase database/egress and Netlify bandwidth, runtime, requests and credit-reset date. Keep private exports; the application's single-row revisions are conflict protection, not historical backups. Do not activate recharge, buy credits, change plans or start paid APIs as part of this release preparation.
