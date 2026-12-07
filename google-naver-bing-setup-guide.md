# Google, Naver, Bing and Daum setup

Prepared 7 December 2026. No account registration, DNS changes or search submissions were performed. Indexing remains disabled. Ownership verification is separate from launch approval.

## Google Search Console

1. Sign in to your own [Search Console](https://search.google.com/search-console/). Add a **Domain property**, entering `onsiteitdesk.com` without a protocol or path.
2. Copy the exact TXT value Google supplies. It starts with `google-site-verification=`; this report deliberately supplies no invented token.
3. In Hostinger's DNS editor for the authoritative zone, **add** a TXT record at the root (`@`, or the root entry required by that editor). Paste Google's value and retain its suggested/default TTL. Do not edit or replace MX, SPF, DKIM, Resend or Netlify records. If Hostinger is not the authoritative DNS host, add the record at the actual authoritative host instead.
4. Return to Google and verify after DNS propagation. Keep the TXT record. See [Google's ownership instructions](https://support.google.com/webmasters/answer/9008080).
5. Do not request indexing yet. Once the owner explicitly approves launch and the production checks below pass, submit `https://onsiteitdesk.com/sitemap.xml` in Sitemaps.
6. Inspect the homepage, `/ko/`, a service page and the booking and quotation pages. Check the live URL, declared/selected canonical, crawl access and indexing eligibility. Request indexing for those priority pages once; repeated requests do not force inclusion.
7. Review Page indexing exclusions, sitemap processing, Search performance and Core Web Vitals. Filter by country, query and page. Impressions count appearances; clicks count visits from search; CTR is clicks divided by impressions. Compare meaningful periods after enough data accumulates. A new site may have no field performance data.

Domain-property verification uses DNS, so `GOOGLE_SITE_VERIFICATION` is unnecessary for this method. The optional variable supports Google's HTML-tag method for a URL-prefix property only.

## Naver Search Advisor

1. Sign into your own [Search Advisor](https://searchadvisor.naver.com/) and add the canonical HTTPS site.
2. Select HTML-tag ownership verification. Copy only the actual `content` token from `naver-site-verification` into `NAVER_SITE_VERIFICATION` in Netlify Production, then rebuild this existing site.
3. Confirm that View Source on the English homepage contains the exact tag, then verify in Naver. Do not invent a token or add the entire HTML tag as the value.
4. After launch approval, submit the sitemap under Requests and use collection/indexing reports to inspect discovery. The Korean pages are included in the same approved sitemap; do not create a separate duplicate Korean domain.
5. Keep useful Korean content visible without JavaScript, with distinct titles, descriptions and self-canonicals. Follow the [official SEO introduction](https://searchadvisor.naver.com/guide/seo-basic-intro) and [feed submission guide](https://searchadvisor.naver.com/guide/request-feed).

RSS evaluation: the four guides are static editorial resources, not a frequent publication stream. No RSS endpoint was added. Naver recommends the sitemap as the broader discovery mechanism. Add a genuine full-content RSS feed only if regular publishing creates a reader need; do not submit an empty or nonexistent feed.

## Bing Webmaster Tools and Copilot discovery

1. Sign into [Bing Webmaster Tools](https://www.bing.com/webmasters/). Import the verified Search Console property if that option is available, or add this site directly.
2. For HTML-tag verification, copy the actual `msvalidate.01` content token into `BING_SITE_VERIFICATION` in Netlify Production and rebuild. Confirm it in the homepage source and complete verification.
3. After launch approval, submit the canonical sitemap. Inspect important URLs, crawl errors and search performance. Follow the current options presented in the authenticated account and [Bing's webmaster guidance](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a).

IndexNow evaluation: useful for notifying participating engines about real additions, updates and removals. It does not guarantee indexing and does not replace a sitemap. No key, endpoint or automatic submission job was introduced before launch approval. If adopted later, host the actual ownership key file, send only changed canonical URLs and never resubmit unchanged URLs on a timer. See [IndexNow documentation](https://www.indexnow.org/documentation).

## Daum

Use the owner's account at [Daum Search registration](https://register.search.daum.net/searchForm.daum?act=search). Choose the applicable website category, provide the real business identity, canonical URL and accurate Korean description, and follow the [review and document rules](https://register.search.daum.net/info.daum?act=guidet1). Eligibility and approval are Daum's decision. Do not invent an address, registration number or local office. No automatic submission was performed.

## Exact Netlify configuration

| Variable | Value now | Future value after explicit approval | Secret checkbox | Context |
|---|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://onsiteitdesk.com` | same | No | Production |
| `SEARCH_LAUNCH_APPROVED` | absent or `false` | `true` | No | Production only |
| `SEARCH_INDEXING_APPROVED` | `false` | `true` | No | Production only |
| `CONTENT_PUBLICATION_APPROVED` | `false` | `true` | No | Production only |
| `GOOGLE_SITE_VERIFICATION` | absent | actual Google HTML-tag token, only if using URL-prefix verification | No; public token | Production |
| `NAVER_SITE_VERIFICATION` | absent | actual Naver HTML-tag token | No; public token | Production |
| `BING_SITE_VERIFICATION` | absent | actual Bing HTML-tag token, unless using import | No; public token | Production |

`SEARCH_LAUNCH_APPROVED` is new and intentionally defaults off so older inherited approvals cannot publish this release. The other two approval names already existed in source; their current Netlify values cannot be inspected through this workspace. Optional verification values must be obtained from the owner's accounts. Do not set tokens unless actually needed. No email variables need changing.

Netlify supplies `NETLIFY=true`, `CONTEXT=production`; Next sets `NODE_ENV=production`. Do not manually override these platform values. All are checked, together with the exact canonical origin. Preview and branch builds stay noindex even if approval flags are inherited. Set all approval flags false in those contexts as defense in depth.

After approved changes, use Deploys → Trigger deploy → Deploy site for the existing production branch. A rebuild is necessary because metadata, response headers, robots and sitemap are generated at build time. Verify removal of noindex only on approved pages, reciprocal language links, and 76 sitemap URLs. `/privacy/`, `/contact/` and their Korean equivalents remain noindex and excluded. APIs and verification artifacts also remain noindex. To roll back indexing, set `SEARCH_LAUNCH_APPROVED=false` and rebuild; disabling future crawling is not instantaneous removal from an engine's existing index.
