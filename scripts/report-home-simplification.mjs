import fs from 'node:fs';
const root='verification/home-simplification',median=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)];
const runs=stage=>[1,2,3].map(n=>JSON.parse(fs.readFileSync(`${root}/performance-${stage}/_-mobile-${n}.json`)));
const perf=Object.fromEntries(['before','after'].map(stage=>{const rs=runs(stage);return [stage,{score:median(rs.map(r=>r.categories.performance.score*100)),lcpMs:median(rs.map(r=>r.audits['largest-contentful-paint'].numericValue)),tbtMs:median(rs.map(r=>r.audits['total-blocking-time'].numericValue)),cls:median(rs.map(r=>r.audits['cumulative-layout-shift'].numericValue)),bytes:median(rs.map(r=>r.audits['total-byte-weight'].numericValue)),benchmarkIndices:rs.map(r=>r.environment.benchmarkIndex)}];}));
const before=JSON.parse(fs.readFileSync(`${root}/before/measurements.json`)),after=JSON.parse(fs.readFileSync(`${root}/after/measurements.json`));
const heights=before.map((r,i)=>({locale:r.locale,width:r.width,before:r.height,after:after[i].height,reduction:Math.round((1-after[i].height/r.height)*100),beforeRequests:r.resources.length,afterRequests:after[i].resources.length}));
fs.writeFileSync(`${root}/comparison.json`,JSON.stringify({heights,performance:perf},null,2));
fs.writeFileSync(`${root}/report.md`,`# Onsite IT Desk — local refinement review

Date: 30 December 2026 (Asia/Karachi). No push, deployment, purchase or real enquiry submission.

Open [the consolidated visual preview](preview.html), [English local site](http://127.0.0.1:3104/) or [Korean local site](http://127.0.0.1:3104/ko/).

## Implementation

- Removed the homepage interactive map, language selector, markers, controls, legend and regional request panel. Homepage captures request no map/worker/tile resources.
- Moved emergency assistance to the former map position, with burgundy/red, white text, green WhatsApp, direct phone and request assistance links. Emergency appears first on mobile. Removed the footer duplicate.
- Added compact nationwide coverage with all 13 existing location labels and exactly two coverage actions. Per-request availability qualification remains.
- Updated shared hourly pricing to L1 $39, L2 $49 and L3 $69. Forms, calculator, directory, cards, profiles, customer/business emails and commercial copy use shared pricing. All ten approved records have null individual rates; there were no additional individual prices to reduce. Travel remains capped at $79; fixed fees and minimums were not altered.
- Removed the hero assurance labels, preparation/practical guidance block and adjacent scope/booking preparation block from the homepage. Retained relevant guidance on its existing pages.
- Preserved approved WebP photographs and alt text; added contrast, controlled brightness, consistent crops, dark overlays, small icons and bilingual HTML keyword overlays to the six main services.
- Preserved every engineer biography, portrait, location, classification and ten technical skills. Ten engineer identities have two language routes each, for twenty profile pages.
- No changes to researched keyword mappings, route definitions, metadata, hreflang, sitemap, robots, indexing logic, Supabase, publication schedules or contact handlers. Shared map code and MapLibre remain because other pages still use them.
- Preserved the pre-existing local edit to src/app/english-font.css and unrelated files.

## Verification

Passed: production build (202 generated pages), TypeScript, ESLint with zero warnings, git diff whitespace checks; 106 bilingual route/SEO checks; 20 bilingual engineer profile SEO checks and 20 explicit profile price/portrait/ten-skill checks; 20 localized shared card/detail checks; approved pricing/server/email arithmetic (12 combinations); package pricing (81 combinations); 2 bilingual browser calculator cases and 4 booking/quotation engineer selections; request validation, confirmation guards and mocked email delivery/failure tests; legacy calculator arithmetic/input bounds/indexing tests.

Sixteen English/Korean home/directory/booking/pricing views at 390px and 1440px passed axe WCAG A/AA and 2.1 AA checks with no findings or horizontal overflow. Automated accessibility checks do not replace a manual assistive-technology review. No live forms were submitted.

An older test expected contact pages to be excluded from search. The existing approved application explicitly includes them. Updated that test expectation only; no indexing behavior was changed.

## Homepage size

| Language | Width | Before height | After height | Reduction | Resource requests before / after |
|---|---:|---:|---:|---:|---:|
${heights.map(r=>`| ${r.locale} | ${r.width}px | ${r.before}px | ${r.after}px | ${r.reduction}% | ${r.beforeRequests} / ${r.afterRequests} |`).join('\n')}

Screenshots use production builds, the same local environment and existing font override. Offscreen content rendering is enabled for capture only so all cards appear in full-page evidence. Image/animation timing may vary.

## Mobile performance comparison

Original commit 107ccb4 was built in an isolated temporary worktree with the same environment and existing local font change. Both original and revised sites used Next production servers and Lighthouse 13.9.1 simulated mobile throttling, three runs per version.

| Median metric | Before | After |
|---|---:|---:|
| Performance score | ${perf.before.score} | ${perf.after.score} |
| LCP | ${Math.round(perf.before.lcpMs)}ms | ${Math.round(perf.after.lcpMs)}ms |
| Total blocking time | ${Math.round(perf.before.tbtMs)}ms | ${Math.round(perf.after.tbtMs)}ms |
| CLS | ${perf.before.cls} | ${perf.after.cls} |
| Transferred bytes | ${perf.before.bytes} | ${perf.after.bytes} |

The measured Lighthouse score regressed in this local run; this is not a demonstrated performance improvement. Runs varied substantially (including CPU benchmark variation), so these numbers are insufficient to attribute the regression to a particular change. The revised page is shorter, has fewer fully scrolled resource requests and no map requests, but a repeat on a quiet machine or controlled staging environment is recommended before release. Raw reports are in performance-before/ and performance-after/. Earlier exploratory runs under concurrent builds are in lighthouse-after/ and are excluded from this comparison.

## Approval state

All requested implementation work and local checks are complete. Owner visual approval and any release decision remain pending. The mobile performance result is a review limitation, not a passed improvement claim. No deployment was attempted.
`);
console.log(JSON.stringify({heights,performance:perf}));
