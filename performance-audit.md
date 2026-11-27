# Performance audit — Stage 10 review update

Stage 10 preserves the approved Stage 9 visuals and assets. Fresh mobile Lighthouse 13.6.0 lab runs on the local production server use 412×823 / DPR 1.75, simulated network throttling and 4× CPU slowdown. Three runs per homepage were measured before and after the retained change; no other browser regression suite ran concurrently with those measurements. Background workstation variability still applies. These are laboratory results, not visitor field data.

| Page | Before score median (range) | Retained score median (range) | Retained LCP median | CLS | Accessibility / best practices |
| --- | --- | --- | --- | --- | --- |
| English home | 87 (86–97) | 93 (89–97) | 1.08s | 0 | 100 / 100 |
| Korean home | 83 (63–89) | 85 (73–86) | 1.23s | 0 | 100 / 100 |

The actual LCP element is decorative hero lettering, not a photograph. Visible home/contact Link prefetches previously added startup RSC requests and contact-page resources; those specific links now fetch on navigation, retaining Next client navigation without a new client component. Logo loading is eager; below-fold galleries remain lazy and sized with Next Image. Fonts, heading metrics, glyphs, map mask and animation timings remain unchanged. All 90 final local page/viewport H1 boxes and page heights match Stage 9.

The font-preload experiment removed an unused 92 KB English preload on Korean pages, but its measured score medians were worse (85 English / 76 Korean), so it was reverted. AVIF at the tested quality produced larger files and significantly longer encoding than WebP for the three inspected photos, so WebP was retained. These are measured decisions for this configuration, not universal format claims.

Korean performance remains below the preferred 90 target; framework hydration and main-thread work remain limitations. Do not claim all pages score 90+, field Core Web Vitals pass, or complete performance non-regression. Noindex intentionally lowers Lighthouse SEO scores. Live Stage 10 measurement and deployment verification are documented in the local stage report after the authorized push.

## Historical Stage 6 evidence

The older audit below is retained as historical evidence. Its missing-asset statements describe that stage; Stage 9 subsequently incorporated owner-authorized logo/icons, nine photographs and the portrait. QR/PDF business publication and real email delivery remain pending.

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
