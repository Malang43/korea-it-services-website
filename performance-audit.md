# Performance audit — Stage 6

Actual local laboratory measurements against `next start` on localhost:3001. Lighthouse 13.6.0, mobile emulation 412×823/DPR 1.75, simulated 150 ms RTT/1638.4 Kbps throughput and 4× CPU slowdown. This is separate from the layout regression at 1440×900, 768×1024 and 390×844. Table values are medians of three final-build runs per page (each score/metric independently aggregated), not production field data or guarantees.

Final isolated runs occurred after other browser regression processes finished. Earlier/intermediate measurements are retained for troubleshooting; the first baseline had concurrent browser work and must not be presented as a controlled before/after benchmark. Raw Lighthouse reports retain settings, audits, opportunities and resource details.

| Route | Performance (range) | Accessibility | Best practices | SEO | FCP (s) | LCP (s) | CLS | TBT (ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 89 (88–92) | 100 | 100 | 66 | 1.07 | 1.07 | 0.0000 | 344 |
| /ko/ | 88 (76–91) | 100 | 100 | 66 | 1.26 | 1.26 | 0.0000 | 470 |
| /field-services/ | 90 (88–94) | 100 | 100 | 66 | 0.94 | 0.94 | 0.0034 | 410 |
| /ko/field-services/ | 81 (69–84) | 100 | 100 | 66 | 1.23 | 1.23 | 0.0000 | 764 |
| /contact/ | 88 (85–90) | 100 | 100 | 66 | 0.96 | 0.96 | 0.0034 | 465 |
| /ko/contact/ | 83 (75–91) | 100 | 100 | 66 | 1.10 | 1.13 | 0.0000 | 641 |

INP: not established. There is no production traffic, CrUX dataset or representative session distribution. TBT is a lab diagnostic, not a reported INP value. CLS is below 0.1 in the measured pages. Some LCP/performance/TBT targets remain unmet; do not describe all pages as 90+ or Core Web Vitals passing. SEO scores are deliberately reduced by the required noindex policy; do not enable indexing to improve a score. Accessibility/best-practice scores are automated outcomes, not comprehensive certifications.

## Implemented optimizations

English now uses an approximately 91 KB licensed Latin/navigation subset, and Korean uses an approximately 150 KB common-character subset rather than downloading the complete approximately 2.06 MB font for ordinary content. Outlines, variation axes and metrics are retained. Internal derivative names respect the OFL reserved font name. Korean CSS unicode ranges transparently load the complete original for uncommon/future characters. Regenerate after new copy to keep common downloads small; ordinary npm builds need no font tooling. English future non-Latin copy needs glyph review and subset regeneration. Resource preloads use next/font for English and React's preload for Korean.

The 2,871 map dots now live in a cacheable public-domain SVG layer rather than thousands of inline DOM nodes/serialized React elements. Exact positions, radius, opacity, route geometry and animations remain. The layer transfers at roughly 10 KB compressed in the homepage run. Automatic prefetch is disabled for the explicit language-switch link; actual switching is retested. Some measured pages still request both locale subsets through shared route/resource behavior, as the resource summaries show; further preload/prefetch profiling remains useful. Existing server components and small client islands remain; no animation/UI/runtime dependency was added.

Genuine project photographs and logo are still unavailable, so there is no valid final-image LCP/crop acceptance claim. Existing Next Image components reserve frames and use responsive sizes; optimize approved AVIF/WebP sources, avoid overlarge downloads and prioritize only an actual above-fold LCP image after images arrive. Current hero is text/decorative lettering. No external analytics, chat, remote font or map-tile service is introduced.

## Remaining work and measurement limits

`verification/stage-6/resource-summary.json` records actual per-page script/font/style/document transfer totals and JavaScript execution details. Framework hydration and client-navigation work still contribute TBT; shared Next code includes browser compatibility/unused-code opportunities. Do not remove framework code blindly or trade away accessibility/routing for a synthetic score. The approved map animation is unchanged and reduced-motion is verified; real-device GPU/battery behavior still needs testing.

Several stylesheets block rendering; the current compressed files are small, and further consolidation needs route-specific measurement to avoid shipping all styles everywhere. Missing real images and future provider/analytics integrations may change results. Retest three isolated runs per representative page on the actual Vercel HTTPS host, include real mobile devices, then collect field LCP/INP/CLS with consent-appropriate telemetry and Search Console. Production CDN latency, geographic audience, caches and hardware are not represented by localhost. Repeat after approved content, imagery or dependencies change.
