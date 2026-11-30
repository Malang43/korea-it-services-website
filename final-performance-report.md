# Final performance report

1 December 2026. Measurements are Lighthouse laboratory runs in local Chrome with simulated mobile throttling; they are not real-user monitoring or a performance guarantee.

## Public Netlify baseline

| Route | Performance | Accessibility | Best practices | SEO | LCP ms | TBT ms | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 61 | 100 | 100 | 69 | 3090 | 2255 | 0.0037 |
| `/ko/` | 67 | 100 | 100 | 69 | 3258 | 1418 | 0.0028 |
| `/services/network-infrastructure/` | 80 | 100 | 100 | 69 | 2500 | 677 | 0.0028 |
| `/contact/` | 79 | 100 | 100 | 66 | 1083 | 872 | 0.0028 |

Raw baseline reports: `verification/netlify-final-refinement/lighthouse-live-*.json`; summary: `performance-live.json`. These baseline runs overlapped the route audit, so machine contention can affect blocking-time scores. Do not infer a causal percentage improvement from a single before/after score. Low SEO scores partly reflect the deliberately retained noindex setting.

## Implemented efficiency work

- Content and social-image routes remain prerendered; no estimator API, periodic regeneration, database, analytics or exchange-rate fetch was introduced.
- Review-locked contact forms now render their disabled status immediately and skip the availability API fetch. This removes a function request per contact-page view while preserving the server-side disabled-delivery override.
- Coastline and world-dot geometry are cacheable local SVG assets, not hydrated path arrays or remote map tiles. Only city coordinates and selection UI enter the Korea-map client component. Service illustrations render on the server without an animation library.
- The Korean subset was regenerated for new copy and the shared coverage list; it remains about 115 KB, with a full-font fallback for future characters. Existing local font swap behavior is retained.
- The six already-redacted WebPs are unchanged and continue to use responsive Next/Image delivery. The original hero remains high priority; gallery images remain lazy outside verification. Verification intentionally forces lazy photos to decode before screenshots and does not change production loading behavior.
- CSS handles microinteractions, honors reduced motion and pauses global-map animation outside the visible section. Static geometry avoids animation work on thousands of dot nodes.

The new world SVG is 136,117 bytes uncompressed versus the previous 17,884-byte WebP. Local Brotli compression produces 5,247 bytes for the world SVG and 9,467 bytes for the 32,671-byte coastline SVG; these are compression estimates, not measured Netlify billing or actual transfer bytes. The choice preserves vector sharpness and geographic projection consistency. No raw shapefile or geography SDK ships.

## Final measurement protocol and limits

The final **local production-build** mobile laboratory run produced:

| Route | Performance | Accessibility | Best practices | SEO | LCP ms | TBT ms | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 84 | 100 | 100 | 69 | 3284 | 351 | 0 |
| `/ko/` | 66 | 100 | 100 | 69 | 4024 | 925 | 0 |
| `/services/network-infrastructure/` | 84 | 100 | 100 | 69 | 2967 | 441 | 0 |
| `/contact/` | 88 | 100 | 100 | 66 | 929 | 472 | 0.0006 |

The Korean homepage remains a performance improvement opportunity; its score is not represented as an improvement. Its measured font requests were the 49 KB Latin subset and 115 KB Korean subset, with no full 2 MB fallback request in this run. Total measured local page transfer was about 438 KiB. Local and remote test conditions differ, so these values are not a controlled hosted before/after experiment.

Run Lighthouse on the local production build and then the deployed Netlify release, retaining raw reports. The post-deploy runs are recorded under `verification/netlify-final-refinement/` and summarized in the final handoff, after the deployment actually exists. Scores vary with CPU, network, cache warmth and image transformation cold starts. Accessibility audits complement keyboard/touch testing; automated results do not establish full WCAG conformance.

[Current official Netlify credit-based plan documentation](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/) lists 300 Free credits per month with a hard limit, and 15 credits per production deployment. Requests, bandwidth and compute also consume credits. This task consolidates source changes into one authorized GitHub push and automatic production deployment. No paid AI tool, plan, credit pack or recharge was enabled. Actual account consumption is **not measured**: no authenticated Netlify usage dashboard is available in this session. Review Usage & billing in the account before estimating remaining monthly capacity.
