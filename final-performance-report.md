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

Lighthouse was run on the local production build and on the verified Netlify release, with raw reports retained under `verification/netlify-final-refinement/`. The completed hosted measurements appear below and in the final handoff. Scores vary with CPU, network, cache warmth and image transformation cold starts. Accessibility audits complement keyboard/touch testing; automated results do not establish full WCAG conformance.

[Current official Netlify credit-based plan documentation](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/) lists 300 Free credits per month with a hard limit, and 15 credits per production deployment. Requests, bandwidth and compute also consume credits. This task consolidates source changes into one authorized GitHub push and automatic production deployment. No paid AI tool, plan, credit pack or recharge was enabled. Actual account consumption is **not measured**: no authenticated Netlify usage dashboard is available in this session. Review Usage & billing in the account before estimating remaining monthly capacity.


## Final hosted measurements — complete

Commit **655fd7f66c7ea0e792413de3f502c8e4a056582e** is verified on the public Netlify site. The following simulated-mobile Lighthouse runs were collected from the actual hosted release after browser interaction/screenshot testing finished. They are laboratory measurements on this Windows/Chrome machine, not real-user field data.

| Route | Performance | Accessibility | Best practices | SEO | LCP seconds | TBT ms | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 58 | 100 | 100 | 69 | 3.328 | 3215.5 | 0.0037 |
| `/ko/` | 64 | 100 | 100 | 69 | 2.737 | 1593.0 | 0.0037 |
| `/services/network-infrastructure/` | 85 | 100 | 100 | 69 | 1.888 | 529.0 | 0.0037 |
| `/contact/` | 78 | 100 | 100 | 66 | 1.325 | 966.0 | 0.0037 |

Because homepage blocking was high and the benchmark index varied between routes, a second homepage-only run was taken without changing the site:

| Repeat route | Performance | LCP seconds | TBT ms | CLS |
| --- | --- | --- | --- | --- |
| `/` | 64 | 2.419 | 2441.0 | 0.0037 |
| `/ko/` | 63 | 3.496 | 562.5 | 0.0037 |

The repeat confirms variability, not uniformly fast homepage performance. English homepage scores ranged 58–64 and Korean 63–64. Main-thread blocking and rendering remain a **noncritical performance follow-up**. No critical functional/deployment/safeguard failure was found, and no code or hosting setting was changed to chase scores.

Profile inspection found substantial style/layout and application-script work, plus work attributed to Netlify's injected `/.netlify/scripts/hud?variant=public`. The first English run includes a roughly 678ms long task attributed to that HUD. This is observed attribution, not proof that the provider HUD is the sole cause. CPU benchmark indices varied considerably, and cache/network conditions affect results; no controlled percentage improvement or real-user Core Web Vitals claim is made. No scripts were blocked to improve the reported measurements.

Accessibility and best-practices Lighthouse scores were 100 on all four primary live pages and both repeated homepages. The SEO crawlability audit fails intentionally because noindex remains required; the lower SEO score is not a search-ranking measurement. The separate 70-route SEO verification confirms unique titles/descriptions, Netlify canonical/hreflang/Open Graph/social image origins, JSON-LD and noindex headers.

Both live map assets are Brotli encoded and byte-identical after decoding to the verified local release. This does not establish actual billed bandwidth or remaining monthly credits. The contact interaction tour generates zero API requests while delivery is locked. The live API independently returns enabled:false / code:disabled.

Raw hosted results: `verification/netlify-final-refinement/lighthouse-final-live-*.json`, `performance-final-live.json`, `lighthouse-final-live-repeat-*.json`, and `performance-final-live-repeat.json`. The original baseline and local reports remain separate. Final screenshots and accessibility/interaction evidence are in the `live/` subdirectory.

This report was completed locally after the deployed release was verified. No additional GitHub push, production deployment, paid tool, credit purchase or business-service activation occurred.


## Enterprise platform local review — 12 December 2026

This appendix preserves the entire pre-existing report above. It covers the uncommitted enterprise expansion, not a new production deployment.

Three Lighthouse runs per homepage/language/device in Chromium153 against the production-mode local build at port3001. Mobile uses Lighthouse simulated mobile/network/CPU throttling; desktop uses its desktop configuration. Raw reports and traces: `verification/enterprise-platform/performance-final/`.

| Language | Profile | Performance median | LCP ms | TBT ms | CLS | Transfer KiB |
|---|---|---:|---:|---:|---:|---:|
| EN | desktop | 76 | 1255 | 308 | 0.00022 | 459 |
| EN | mobile | 66 | 1921 | 4363 | 0.00015 | 454 |
| KO | desktop | 54 | 2080 | 476 | 0.00392 | 586 |
| KO | mobile | 60 | 2091 | 9118 | 0.01774 | 581 |

Accessibility and Best Practices score100 in all final samples. Lighthouse SEO scores69 solely because local preview intentionally blocks indexing; the separate 84-route SEO regression passes canonical URLs, hreflang, schema and unique metadata. The preview publication safeguards were not weakened to inflate this score.

The pre-final diagnostic batch is retained in `verification/enterprise-platform/performance/` (EN desktop91/mobile63; KO desktop82/mobile62 medians). It is not substituted for final measurements. Final host benchmark indices ranged 598–865; the earlier batch included indices above1000. This shared Windows host had other user Chrome processes running, so comparisons are noisy. User processes were not stopped. These are local lab measurements, not production CDN performance, CrUX or an INP field measurement.

Implemented optimizations: two additional service images are metadata-stripped 640×426 WebP files (about40KiB each); existing responsive Image sizing/lazy loading is retained; the hero now uses explicit eager loading and high fetch priority. Its LCP request-discovery audit passes in the final build. Forms remain dynamically loaded client components; the international-phone implementation and its245-country validation are retained. The common Korean font subset was regenerated for the new content (637 common glyphs with the existing full fallback). Icons reuse Lucide and animations use CSS, with pause controls and reduced-motion handling. No runtime dependencies or large animation libraries were added.

Remaining limitation: main-thread blocking remains substantial and performance targets are not met, particularly on mobile and in the final Korean desktop samples. Roughly53KiB of JavaScript and15KiB of shared legacy CSS were flagged as potentially unused in the initial batch; removing framework behavior or shared legacy-page styles without route-level separation would risk existing functionality. No claim is made that all mobile performance concerns are resolved. The selected design and functional safeguards have been preserved.

Netlify's Free-plan badge is hosting-controlled. Supported configuration guidance was reviewed at https://docs.netlify.com/manage/projects/powered-by-netlify-badge/ . No account setting, paid upgrade or badge-hiding workaround was attempted. The guided support control is positioned on the left. Local preview does not reproduce Netlify's injected production badge; its final live overlap/performance requires a separately approved deployment.

No Netlify deployment, credit consumption, DNS change, secret change or real mail delivery was triggered by these measurements.


## Final optimization verification — 12 December 2026

This appendix supersedes the earlier local performance snapshot for the current source. No deployment occurred. Full analysis: [Enterprise platform optimization report](enterprise-platform-optimization-report.md).

| Profile | Fresh before | Optimized | Target | LCP ms | TBT ms | CLS | Transfer saved |
|---|---:|---:|---:|---:|---:|---:|---:|
| English desktop | 76 | 67 | 90+ | 1403 | 426 | 0.00022 | 29.1 KiB (6.4%) |
| English mobile | 65 | 65 | 80+ | 1917 | 4915 | 0.00000 | 29.1 KiB (6.4%) |
| Korean desktop | 63 | 57 | 90+ | 2130 | 363 | 0.00392 | 79.2 KiB (13.5%) |
| Korean mobile | 60 | 61 | 80+ | 1926 | 8669 | 0.01777 | 79.2 KiB (13.6%) |

The90+ desktop and80+ mobile targets are not met. Desktop sample scores declined; mobile scores were essentially unchanged. Transfer fell29.1KiB for English and79.2KiB for Korean; unused CSS audit savings fell from about15KiB to0. Font preloading, static/server boundaries, on-demand service details and native off-screen rendering are implemented. Shared-host timing variability limits causal comparisons; all raw results are retained.

Accessibility/Best Practices100 in every optimized sample. SEO69 reflects intentional local noindex, with the separate84-route SEO and80-URL sitemap checks passing. No test-specific rendering or timing changes were introduced. Screenshots and accessibility tests render all sections for complete inspection; Lighthouse does not use those capture overrides.


## Mandatory correction build — 12 December 2026

Final12-run Lighthouse medians: EN desktop97/mobile70, KO desktop74/mobile63. Final scores vary EN desktop95–98/mobile64–70, KO desktop67–78/mobile62–65. Only EN desktop meets the target; no broad performance-pass claim. Same local harness/presets, normal content and no test manipulation. Style/layout remains the dominant mobile cost. Full raw traces and medians: verification/mandatory-corrections/lighthouse/. Detailed baseline comparison, resource diagnosis and limitations: mandatory-final-corrections-report.md. No production deployment.
