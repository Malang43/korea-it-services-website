# Enterprise platform optimization and visual verification

12 December 2026. Local changes only. No commit, push, deployment, DNS change, production-secret change or Netlify credit use.

The selected layout, images, typography sizes, service order and functionality are preserved. Safe optimizations are implemented and functional regression passes. **The requested Lighthouse performance thresholds are not met; this is not a production-performance approval.**

## Local review

- English: http://localhost:3001/
- Korean: http://localhost:3001/ko/
- Updated visual gallery: http://localhost:3102/
- 270 final captures cover both languages, desktop/mobile, eight service panels, ten role panels, hover states, navigation, coverage, support, forms, pricing and booking preselection.
- Evidence: `verification/enterprise-optimization/`.

## Investigation and safe changes

| Area | Finding | Implementation / outcome |
|---|---|---|
| Images | Hero was already responsive, eager and high priority. Service images were already WebP and lazy loaded. Image downloading alone does not explain the very high blocking time. | All selected assets, resolution and quality retained. Secondary cinematic image now uses low fetch priority. Hero retains high priority. Eight service images still load and display. |
| Fonts | Korean pages unnecessarily requested the 49,040-byte Latin subset in addition to the 123,628-byte Korean subset, through shared next/font preloading. | Font preloading is now language-specific. English uses the same licensed font file with the same Arial fallback metric overrides. Each language requests exactly its own subset. Complete Korean fallback remains available for future characters. |
| CSS | Homepage loaded legacy interior-template CSS; Lighthouse flagged about15KiB as unused. | Added a separate homepage route entry. Legacy template styles remain on interior pages, with a small shared palette/document base. The optimized Lighthouse batch reports0 unused CSS bytes for the homepage audit. |
| Client rendering | The entire homepage and static footer were client components. Full service capability content was available in the initial client module graph. | Hero copy, process, technology labels, partner invite and footer now render on the server. Interactive service, map, profile, menu and motion controls remain client components. Full service details load in a separate chunk on opening a panel; verified in both languages. Approved public profile data is resolved server-side and passed into the profile island. |
| Layout | A representative original Korean mobile trace includes a3.18-second Layout task over1,338 layout objects; another original trace shows3.15 seconds. This is a substantial initial rendering cost, beyond script download size. | Isolated card layout and enabled native content-visibility:auto for below-fold sections, with intrinsic size hints. All HTML remains present. Anchors, keyboard focus, find-in-page, scrolling and printing reveal content normally. Print explicitly renders all sections. |
| Heading wrapping | Diagnostic overrides initially appeared faster, but computed styles confirmed enterprise headings already used normal wrapping. | No heading-balancing change retained. Typography and line wrapping stay selected. |
| Animations | Original trace paint time is small compared with the multi-second initial layout task. Cinematic motion can also affect filmstrip-based Speed Index, but is not established as the sole cause of blocking. | CSS animations retained, with synchronized pause and reduced-motion behavior verified. No test-specific animation suppression, artificial timeout or user-agent detection was added. |
| JavaScript | Roughly53KiB remains flagged as potentially unused, mostly in shared framework/runtime chunks. | No dependency added. Static/client boundaries and on-demand service loading improved; the framework warning remains. No claim is made that JavaScript cost is eliminated. |

## Comparable measurements

| Profile | Fresh before | Optimized | Target | LCP ms | TBT ms | CLS | Transfer saved |
|---|---:|---:|---:|---:|---:|---:|---:|
| English desktop | 76 | 67 | 90+ | 1403 | 426 | 0.00022 | 29.1 KiB (6.4%) |
| English mobile | 65 | 65 | 80+ | 1917 | 4915 | 0.00000 | 29.1 KiB (6.4%) |
| Korean desktop | 63 | 57 | 90+ | 2130 | 363 | 0.00392 | 79.2 KiB (13.5%) |
| Korean mobile | 60 | 61 | 80+ | 1926 | 8669 | 0.01777 | 79.2 KiB (13.6%) |

Each batch contains three Lighthouse runs per language/device (24 reports and traces total), Chromium153, the same Lighthouse desktop/mobile configurations, localhost3001, the same routes and production-mode builds. Raw results are retained in `before/` and `after/`; no score was discarded or substituted. The previously supplied release scores were76/66/54/60; the table uses freshly measured before values, rather than mixing earlier observations into the comparison.

This is a method-matched comparison on a shared Windows host, not an isolated lab. Before benchmark indices ranged684–874, and after indices ranged480–1134. One TypeScript check overlapped part of the before batch; the after batch had no other agent build or browser tests running. Other user processes were left intact. Score changes cannot therefore be attributed solely to the implementation. Desktop medians decreased in this sample; that is disclosed, not hidden. Resource reductions and the single-font checks are directly verified, but a reliable timing improvement or the90/80 targets is not established.

Accessibility and Best Practices score100 in all optimized Lighthouse samples. SEO scores69 solely because this local preview intentionally remains noindex. The separate SEO regression passes. No indexing guard was weakened to inflate a score. These measurements are local lab observations, not production CDN performance or field Core Web Vitals/INP.

## Functional and visual verification

- All eight services visible and functional; services precede coverage and engineers in the DOM and layout.
- Engineer role/profile cards and rates remain one integrated section. Ten records are explicitly service-role templates, not invented people.
- No approved individual currently exists in the publication data. An isolated in-memory approved fixture verifies the actual Book This Engineer rendering, booking URL, server validation and both email templates. It is not persisted in application records or shown in the website. Unapproved personal profiles stay unpublished.
- L1 $39/hour, L2 $59/hour, L3 $79/hour and applicable travel maximum $79/site visit pass calculation, quantity, estimate-download and bilingual email regressions. Travel remains conditional rather than automatically charged at the cap.
- Partner, equipment and retirement forms pass six bilingual review/edit/phone/double-click/success journeys plus18 partial/failure/rate-limit journeys, using intercepted delivery only.
- Existing booking/quotation submission, Back/Forward, retained input, phone validation and calculator journeys pass.
- International phone tests cover245 supported countries,12 valid national/E.164 cases and6 invalid cases. Existing20 additional security checks and request/mail validation tests pass.
- Zero automated WCAG2/2.1/2.2 A/AA findings in14 page samples and both profile dialogs. Accessibility tests explicitly render below-fold sections so culling does not conceal findings. Focus trapping/return and Escape pass.
- Layout checks pass at360,390,768,1024,1366,1440,1920 px in both languages. All72 service/profile expanded captures and all36 service/profile hover captures were regenerated. Main full-page dimensions are unchanged: EN390×5618 and1366×3547; KO390×5341 and1366×3527.
- Full-page screenshots temporarily render all below-fold sections to capture the entire document; timing audits use normal delivered CSS without screenshot overrides. The desktop sampled static area differs by only about0.23–0.25% of pixels; mobile image rasterization differences are about10% in the sampled area, so pixel identity is not claimed. Visual inspection confirms the same imagery, card sizes, copy and typography. No image files were modified by this optimization pass.
- All80 URLs generated by the sitemap under process-local mocked publication flags return200 locally, including language alternates. All84 content routes pass canonical, hreflang, unique metadata and structured-data regression. Existing76 URLs remain included. Local preview stays noindex with its empty preview sitemap.
- Crawler/indexing/security configuration and search verification files remain unchanged. No runtime dependencies, original profile records or production configuration were changed.

## Social verification

LinkedIn links directly to https://www.linkedin.com/company/onsiteitdesk/ . The owner-supplied Facebook sharing URL resolved in a normal browser to the public page titled Onsite It Desk | Seoul. Both canonical and og:url identify https://www.facebook.com/people/Onsite-It-Desk/61597081510828/ . A second direct visit confirmed that same canonical identity. The sharing destination was replaced in public configuration with that canonical URL; both verified links are included in Organization.sameAs. No social embed or tracker was added.

## Approval and remaining limits

Build, lint, TypeScript, functional, accessibility and SEO regressions pass. Performance thresholds do not pass and remain an acceptance limitation, especially mobile main-thread blocking. No new external penetration test, real inbox delivery, distributed Netlify enforcement or live CDN benchmark is claimed. No fake names, ratings, completed-job counts, availability or service claims were introduced.

The expanded platform remains local. Deployment must wait for visual approval and current Netlify credit verification. The earlier credit balance is not treated as current authorization for this task. Hosting badge, DNS, plan and secrets remain unchanged.
