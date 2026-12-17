# CMS choice and monthly resources

## Current cost confirmation, 16 December 2026

The earlier setup snapshots below predate the now-working development project. No new subscription, paid AI API, hosting resource or production deployment was activated by the final corrections. Additional CMS subscription cost remains **USD0/month within Supabase Free limits**:500MB database,5GB uncached and5GB cached egress,1GB storage, two active projects and possible inactivity pause after one week, rechecked against [official Supabase pricing](https://supabase.com/pricing).

The [current Netlify pricing page](https://www.netlify.com/pricing/) lists Free at USD0 with a300-credit limit, Personal USD9/month with1,000 credits and Pro from USD20/month with3,000 credits. Production releases cost15 credits, bandwidth20/GB, requests2/10,000 and Functions compute10/GB-hour. These are public planning references, not a finding about the owner's actual plan, balance or future bill. The owner must confirm the existing account; no upgrade or recharge was activated.

The final website's cold local resource transfers are around0.46–0.58MB in the measured routes; the older250KB/view model below is only a historical assumption and understates a wholly cold session. Browser caching, images, RSC navigation, bots and actual CDN behavior materially affect usage. Current production traffic and function execution are not available, so an exact monthly hosting total cannot be asserted. The final release report retains measured local results and separates them from production usage. Local builds/tests consume no Netlify deployment credits.

Choose the private Supabase store plus the new administrator interface, existing local image library and request-time publication gate. Estimated additional subscriptions: **USD0/month within Free quotas**. No account was created, subscription bought, remote SQL executed or production deployment made. Account-specific Netlify plan/usage remains unknown.

## Provider comparison

| Provider | Articles / content storage | API / image / bandwidth limits | Authentication and scheduling | Netlify fit / decision |
|---|---|---|---|---|
| Supabase Free | 500MB database; no per-article quota; application guard 1,000 records / 4,000,000 JSON characters | API requests advertised unlimited, subject to capacity and 5GB uncached egress; 1GB file storage and separate 5GB cached Storage egress | Private RLS table; server secret key (legacy service-role fallback); local single-admin signed session. Application daily scheduling, no paid scheduler | HTTPS server fetch; selected. Two active projects; inactivity pause after one week; no automatic backup or uptime promise |
| Sanity Free | 10,000 documents, drafts included; two public datasets | 250,000 API and 1M CDN requests/month; 100GB assets and 100GB bandwidth | Studio account/token; native scheduled drafts paid. Free public datasets unsuitable for storing future approved content privately | Read adapter retained; private dataset requires Growth, starting USD15/seat/month; not activated |
| Contentful Free | Starter Space: 10,000 records, 25 content types, two environments; two locales | 100,000 combined delivery/preview/management calls/month, 50GB asset bandwidth; 50MB upload limit; no quota overages | Account/tokens; native scheduling entitlement must be confirmed; application scheduler possible technically | Current Free permitted use excludes commercial use. Reject for this commercial site; old read/export adapter is compatibility only |
| Local JSON mock | Workspace disk; same application collection guard | No external API or cloud storage | Same admin workflow; file lock and atomic rename; no external scheduler | Development only; hosted mock is rejected. Not sustainable Netlify persistence |

Supabase source: [pricing](https://supabase.com/pricing), [egress distinctions](https://supabase.com/kb/faqs/platform/egress-cost), [database function permissions](https://supabase.com/docs/guides/database/functions). Its request allowance does not remove database, capacity or egress limits. No Supabase Auth emails, Realtime, Edge Functions, Storage uploads or image transformations are used by this implementation.

Sanity sources: [pricing](https://www.sanity.io/pricing), [document/request/asset quotas](https://www.sanity.io/answers/using-sanity-for-multiple-projects-on-free-plan), [scheduled drafts](https://www.sanity.io/docs/studio/scheduled-drafts). Contentful sources: [space quotas](https://www.contentful.com/pricing/), [Free commercial restriction and usage limits](https://www.contentful.com/help/admin/usage/usage-limit/). No unlimited asset-storage quota is assumed where not confirmed. Existing approved local images avoid CMS asset quotas entirely.

## Implemented resource budget

Supabase has one private collection row containing EN and KO together; approved public projection excludes drafts. Management uses optimistic revision checks, not per-article version history. Public fetch caches for 900 seconds with a shared tag. With continuously active traffic, a single cache variant/region has about 2,880 expiry intervals per 30-day month, plus actual invalidations, management operations and failed retries. This is a planning estimate, not an enforced global maximum: extra regions/cold caches and duplicate requests can increase it.

At a 200KB approved projection, 2,880 reads transfer roughly 0.576GB/month; 100 full 250KB admin reads add 0.025GB. At 1MB, public reads alone approach 2.88GB. A 4MB collection could exceed the 5GB uncached allowance; the local collection guard is not a guarantee of fitting egress. Monitor actual bytes, regions and edits; archive or paginate before approaching either limit. Do not assume all 500MB can be served cheaply as a single collection. Database indexes, JSON representation, obsolete row versions and maintenance consume space beyond raw content.

One article/day for a year adds 365 records. At an assumed 20KB bilingual article that is approximately 7.3MB of raw text, before database overhead, and may exceed the current application collection guard depending on the Unicode/JSON representation; plan a paginated/per-article storage migration before that point. The current guard is intentionally stricter than provider capacity. The eight actual source drafts measure 55701 bytes as compact UTF-8 JSON; editor revisions and approval fields add overhead. Keep monthly private exports. Free storage is not a backup strategy.

Featured image association reuses existing hosted WebP assets: no extra CMS image subscription/storage or transformation service. Their delivery still counts toward Netlify bandwidth. New asset uploads are not implemented or required by the selected association workflow; new files need an approved release. The publication gate creates no cron invocations and needs no daily production deployment. It publishes eligible content on the first request at/after the due instant, not a guaranteed background job at exactly 09:00.

## Netlify forecast

Current standard credit pricing: production release 15 credits; bandwidth 20/GB; web requests 2/10,000; Functions compute 10/GB-hour. Netlify Server is a separate meter at 3/GB-hour and is not assumed to be the site's current runtime. Existing account/legacy entitlements must be checked by the owner. Source: [Netlify credit rules](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work/) and [plan allotments](https://www.netlify.com/pricing/).

Planning model, not measured production traffic: 6 web requests per page view, 250KB delivered per view, 1GB memory and 0.25 seconds per dynamically rendered view. Use the real account meter before relying on these estimates.

| Monthly views | Bandwidth credits | Web request credits | Functions compute credits (all views dynamic) | Total before releases |
|---:|---:|---:|---:|---:|
| 1,000 | 5 | 1.2 | 0.69 | 6.89 |
| 10,000 | 50 | 12 | 6.94 | 68.94 |
| 50,000 | 250 | 60 | 34.72 | 344.72 |

Add 15 credits for each separately approved production release. Daily rebuild publication would add 450 credits in a 30-day month; the database architecture avoids that pattern. This batch made zero production releases. With publication enabled, related service sections become request-rendered, as do blog/search/sitemap; the model conservatively treats all views as dynamic. Other pages remain static when unaffected. Netlify cache/runtime acceptance remains pending; real execution times, RSC navigation, bots, large photographs and browser caching can materially change traffic and credits. The Free plan's published 300-credit limit is shared with other team projects; 50,000 modeled views would not fit. Do not enable recharge or buy credits as part of this work.

## Other expenses and operating limits

Optional AI article generation is disabled and no API key/call is configured: incremental AI expense USD0. A ChatGPT subscription is not an API allowance. Any later generation budget must identify model, input/output tokens, translation/review and image costs before owner approval; no speculative token rate is budgeted. Human drafting and Korean/technical review remain necessary.

Domain renewals, existing email delivery, analytics, paid backlink datasets and existing hosting subscriptions are unchanged and not assumed free. No new analytics vendor, paid crawler tool, email service or image subscription was activated. Account reports, real crawler logs and product recommendation tests remain externally pending. Supabase inactivity pause, quota stops, single-row contention and absence of managed free backups are real tradeoffs of the USD0 architecture. Native paid CMS scheduling and guaranteed availability were not silently substituted.

Current setup rechecked for the final handover on15 December2026: the same published Supabase Free allowances and Netlify standard credit rates remain applicable to the estimate, subject to actual account eligibility/plan. The preferred API integration uses SUPABASE_SECRET_KEY on the apikey header. The real development project is configured and14 database/provider/anonymous-permission checks passed, using ordinary test reads/writes. Draft-only JSON imports and seven/thirty scheduling add no AI API calls, daily production releases or paid scheduler. Region/secret/RLS/migration instructions are in supabase-setup-and-migrations.md. No paid service or production release was activated. Public pricing was rechecked for this acceptance batch; actual account balance and measured production usage remain owner evidence.
