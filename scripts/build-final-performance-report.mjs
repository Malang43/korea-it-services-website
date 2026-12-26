import fs from 'node:fs';
const comparison=JSON.parse(fs.readFileSync('verification/final-performance-comparison/summary.json','utf8'));
const seconds=n=>(n/1000).toFixed(2),median=xs=>[...xs].sort((a,b)=>a-b)[Math.floor(xs.length/2)];
const rows=comparison.medians;
const metrics='| Target | Language | Performance | FCP | LCP | Speed Index | TBT | CLS |\n|---|---|---:|---:|---:|---:|---:|---:|\n'+rows.map(r=>`| ${r.target} | ${r.locale.toUpperCase()} | ${r.performance} | ${seconds(r.fcp)}s | ${seconds(r.lcp)}s | ${seconds(r.speedIndex)}s | ${seconds(r.tbt)}s | ${r.cls.toFixed(4)} |`).join('\n');
const resources='| Target | Language | HTML | JavaScript | CSS | Images | Fonts |\n|---|---|---:|---:|---:|---:|---:|\n'+Object.keys(comparison.targets).flatMap(target=>['en','ko'].map(locale=>`| ${target} | ${locale.toUpperCase()} | ${['Document','Script','Stylesheet','Image','Font'].map(type=>(median(comparison.results.filter(r=>r.target===target&&r.locale===locale).map(r=>r.resourceBytes[type]))/1024).toFixed(1)+' KiB').join(' | ')} |`)).join('\n');
const trials='| Target | Language | All three performance scores |\n|---|---|---|\n'+Object.keys(comparison.targets).flatMap(target=>['en','ko'].map(locale=>`| ${target} | ${locale.toUpperCase()} | ${comparison.results.filter(r=>r.target===target&&r.locale===locale).map(r=>r.performance).join(', ')} |`)).join('\n');
const report=`# Onsite IT Desk - consolidated production release candidate

23 December 2026, Asia/Karachi. Based on approved SEO release \`1c09d48\`. **Prepared locally for review; the 85-90+ mobile performance aim remains unmet.** No purchase, push, deployment or production setting change occurred.

## Final matched performance comparison

${metrics}

These are medians of three trials for every target/language. The final local result is **78 English / 80 Korean**, compared with **66 / 64 on existing production**. TBT fell about 58% in English and 70% in Korean. FCP and Speed Index improved, and measured local CLS was zero. English median LCP is approximately 0.12s slower than production in this comparison; Korean LCP is approximately 0.09s faster. Do not describe every metric as improved or the requested score target as passed.

${trials}

[Complete measurements and audit settings](verification/final-performance-comparison/summary.json) retain all twelve JSON/HTML reports. [Screenshot and report gallery](verification/performance-final/review.html) links each trial. Earlier investigation reports remain available and are not substituted for the matched comparison.

Method: same machine, installed Chrome 159, Lighthouse 13.9.1, unmodified default mobile settings, default cache/storage reset, three trials per target/language. Production/local order alternates by round. The runner verifies identical throttling, screen and form-factor settings: simulated mobile networking, 150ms RTT, approximately 1,638Kbps throughput and 4x CPU slowdown. No build, functional browser suite or linter ran concurrently with the final audit sequence. No resource interception, hidden audit-only content, disabled features, audit detection or throttling changes were used.

Production uses HTTPS, its CDN/hosting and the injected Netlify badge; local uses \`next start\` over loopback HTTP. Those hosting/transport conditions cannot be identical before deployment, despite identical audit settings. These are lab results, not physical Android measurements or field Core Web Vitals. Local noindex is intentional and lowers its Lighthouse SEO score; rendered SEO preservation is checked separately.

## Measured causes and focused corrections

1. **Offscreen coverage layout was expensive.** In isolated diagnostic runs, removing coverage reduced aggregate Style & Layout work from about 7.8s to 2.2s. These altered-page diagnostics are not release scores. The actual section now uses browser-native offscreen rendering, with its complete SSR text, links and controls retained. Leaflet remains interactive when the section approaches the viewport. Independent service cards also skip offscreen rendering. The engineer parent remains in normal document flow to preserve the earlier stacked-card overlap fix.
2. **A small icon pulled in a large data graph.** The initial header imported WhatsAppIcon from the emergency-section module, which imported the route registry and published engineer records. The unchanged SVG now lives in a small shared module. Service navigation, profile links and map presentation data were separated from full catalogs. The map receives only approved IDs, names, titles and regions. The final bundle check confirms full engineer publication records are absent from initial homepage JavaScript.
3. **Static cards were doing unnecessary client work.** Service and engineer markup is server-rendered. Small client frames retain carousel controls and delegate modal-opening actions. Service dialog code and the full engineer directory/data load when opened. React Suspense boundaries split hydration into smaller independently scheduled sections and prioritize interactions. Initial content remains in HTML; no initial skeleton or layout redesign was introduced.
4. **The earlier all-inline CSS experiment increased document size.** It was reverted. The pre-optimization local document was about 432KB uncompressed / 88KB transferred; the final document is about 160KB uncompressed / 28KB transferred. Stylesheets can be cached independently again. Leaflet's CSS now loads with its renderer near the map, and a browser check confirms its core rules are absent from initial CSS. Remaining initial shared CSS is render-blocking; it supports the approved responsive layout and multiple states.
5. **Hero delivery was retained and checked.** AVIF sources precede the existing WebP fallback, with fixed dimensions, responsive sizes and a discoverable high-priority first image. The 800px hero alternative is 46,205 bytes versus its 99,512-byte WebP original. Service sizes reflect the approved narrow layout, card portraits request 92px, and the logo uses a small reviewed derivative. Original photographs and reviewed WebPs remain. The carousel retains all five photographs, controls, autoplay timing, visibility pause and reduced-motion support.
6. **Font and caching corrections remain.** Missing Korean symbols previously caused a roughly 2MB fallback font download. The current Korean subset includes them and active copy. The Latin subset also includes the map legend symbols; that addition did not by itself resolve layout cost. Local swap-enabled fonts and locale-specific preload remain. Future uncommon Korean CMS characters can still load the complete licensed fallback. Public image/font caching is bounded to one day with stale revalidation; fixed names are deliberately not marked immutable. Next's content-hashed assets retain its immutable caching.

Median transferred bytes from the final paired audit:

${resources}

The major remaining costs are shared style/layout work and Next/React startup and hydration. Representative final English main-thread measurements still include about 1.9s aggregate Style & Layout and 1.0s Script Evaluation under Lighthouse's model. First-view unused framework/shared JavaScript and CSS remain in the raw audits. They were not deleted indiscriminately because they support real navigation, dialogs, responsive states and interaction. Reaching 85-90+ consistently would require further measured work on the inherited style cascade and framework/main-thread cost. It is not proven impossible, and this report does not claim that performance is fully resolved.

## Preserved map, profiles and emergency support

The existing geographic design, OSM coastline/roads/labels, city markers, Jeju coverage, zoom, keyboard selection, attribution and fallback location list are preserved. Gyeonggi-do uses Suwon as a reference rather than claiming an office. Filled markers represent confirmed profile cities; outlined markers represent request-based coverage. All 12 named cities/regions in both languages matched their expected engineer IDs: **24 successful selections**. Initial tile requests were zero in six mobile viewport/language cases and all six final local Lighthouse runs; tiles load after scrolling. The renderer and its CSS are deferred together. OSM remains a best-effort third-party tile service after activation; no paid subscription was added.

All ten approved engineer identities, photos, cities, classifications, language assignments, rates, profile URLs and prefilled booking paths remain. City highlighting and the approved cards are preserved. The prominent navy 24/7 emergency section, red accent, green WhatsApp action and mobile stacking remain. It clearly promises request intake, with dispatch/availability/response times subject to confirmation.

Verified destinations: \`tel:+821064920015\`, \`https://wa.me/821064920015\`, \`mailto:info@onsiteitdesk.com\`, and the existing bilingual quotation and engineer booking routes. No call, message or real enquiry was sent.

## Ten-engineer skills approval table

[One consolidated table](engineer-skills-consolidated-review.md) and [CSV](engineer-skills-consolidated-review.csv) cover all ten engineers: three existing approved skills each, seven relevant proposed additions, supporting-evidence limitations, approval requirements and English/Korean terminology.

No new qualifications were invented or published. The supplied technical records do not verify 10-15 distinct skills per engineer; the archive contains photographs, and the CV extension register adds language facts rather than technical projects or technologies. Proposed additions require engineer-specific evidence and explicit owner publication approval. Seven verified additions would reach ten skills; extend toward fifteen only where further distinct capabilities are supported.

## Netlify badge without additional payment

Production injects \`/.netlify/scripts/hud?variant=public\` at the hosting edge; it is not a source-code component. The paired production audit includes this approximately 11KB script, while the local build does not.

[Netlify's current documentation](https://docs.netlify.com/manage/projects/powered-by-netlify-badge/) allows teams on Free plans created **before 30 October 2026** to switch it off without extra payment, under **Project configuration > General > Powered by Netlify badge**. No redeployment is needed. Newer Free teams have that setting locked. A visitor's Hide option applies only to that browser/device.

The available local state identifies the project but supplies no usable authenticated token for checking the team's date/plan or setting. **Free removal for this account therefore remains unconfirmed, and the badge has not been removed.** No purchase, hosting change, CSS concealment or CSP workaround was made. An authenticated eligibility check is the remaining step.

## SEO, Supabase and functional verification

[Baseline preservation evidence](verification/performance-final/seo-preservation.json) confirms all 230 planning entries and protected mappings, existing sitemap/robots logic, pricing, bilingual article configuration, editorial workflow/store/auth, article model and CMS schemas remain unchanged from \`1c09d48\`. Supabase configuration and environment files were not changed, and no database write or migration was attempted. Existing public page route files remain unchanged. Server-rendered profile and service content, canonical tags and structured data remain available.

Validation completed:

- Production build: 202 generated pages, TypeScript passed; ESLint and whitespace checks passed.
- 106 bilingual route/SEO checks passed, including canonical/EN/KO/x-default alternates, one H1, valid structured data, direct RSS and protected editorial access.
- 22 viewport/language checks and 20 profile URLs passed. Service/card/map scroll-boundary checks show no overlap; no horizontal document overflow was found.
- Six requested-width homepage renders at 360/390/430px plus Google App/WebView UA configurations passed. Native-DPR Android/Google App UA and iPhone WebKit emulation passed. These are real browser renders with emulation, not physical-device screenshots. The owner confirmed the original compressed screenshot was caused by Android Desktop site.
- Axe: 16 page/width cases, zero violations. Offscreen blocks were painted for this separate accessibility audit; Lighthouse used the unmodified page. Tile failure and keyboard menu dismissal passed. Final local Lighthouse accessibility is 100.
- Lazy service/directory code, all ten directory records, filters, Escape, carousel transition, bounded caching, deferred Leaflet CSS and absence of full publication records in initial JS passed targeted browser checks.
- Pricing passed 12 combinations; bilingual calculator arithmetic and four booking/quotation selections passed without real submissions. Engineer publication safeguards and 20 shared card/CV renders passed. The bilingual editorial queue/approval/session workflow passed isolated tests without external publishing.

## Consolidated release and approval boundary

[Release archive](verification/production-release/onsite-it-desk-final-review.zip), [manifest](verification/production-release/manifest.json) and [instructions](verification/production-release/README.md) package the reviewed changed/new files and selected evidence for the existing baseline repository. Credentials, local environment files, node_modules, build output and Netlify state are excluded. Raw diagnostic traces remain in local verification folders. The archive is verified after creation.

[Visual gallery](verification/performance-final/review.html) contains production-before/local-after mobile and desktop homepages, profile comparisons, map and emergency screenshots, and every paired Lighthouse report. Full-page capture paints offscreen content only for inspection; acceptance performance tests do not apply that override.

**This candidate awaits your approval before any push.** Performance 85-90+ is still an explicit limitation, additional skills await evidence/approval, badge eligibility is unconfirmed, and physical-device verification has not been performed. No production release has occurred.
`;
fs.writeFileSync('ux-refinement-release-report.md',report);
fs.writeFileSync('verification/final-performance-comparison/comparison.md',metrics+'\n\n'+trials+'\n\n'+resources+'\n');
console.log('Updated consolidated release report with all paired measurements and limitations.');
