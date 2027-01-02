import fs from 'node:fs';
import assert from 'node:assert/strict';
const root='verification/master-seo-2026-12-31',out='seo-audit-reports/2026-12-31';
const read=p=>JSON.parse(fs.readFileSync(p));
const before=read(root+'/before/routes.json'),after=read(root+'/after/routes.json');
assert.equal(before.rows.length,after.rows.length);
const changed=[],metadata=[],linkChanges=[];
for(const row of after.rows){const old=before.rows.find(r=>r.url===row.url);assert(old,row.url);
 assert.deepEqual(row.canonical,old.canonical);assert.deepEqual(row.hreflang,old.hreflang);
 const added=[...new Set(row.bodyAnchors.filter(h=>!old.bodyAnchors.includes(h)))];
 const removed=[...new Set(old.bodyAnchors.filter(h=>!row.bodyAnchors.includes(h)))];
 if(row.title!==old.title||row.description!==old.description)metadata.push({url:row.url,before:{title:old.title,description:old.description},after:{title:row.title,description:row.description}});
 if(added.length||removed.length)linkChanges.push({url:row.url,added,removed});
 if(row.textDigest!==old.textDigest||added.length||removed.length||metadata.some(m=>m.url===row.url))changed.push({url:'https://onsiteitdesk.com'+row.url,textChanged:row.textDigest!==old.textDigest,addedLinks:added.length,removedLinks:removed.length});
}
fs.writeFileSync(out+'/metadata-before-after.json',JSON.stringify(metadata,null,2));
fs.writeFileSync(out+'/internal-link-changes.json',JSON.stringify(linkChanges,null,2));
fs.writeFileSync(out+'/changed-urls.csv','URL,Visible text changed,Added body links,Removed body links\n'+changed.map(r=>[r.url,r.textChanged,r.addedLinks,r.removedLinks].join(',')).join('\n')+'\n');
const initialClean=read(root+'/performance-clean/summary.json'),releaseHome=read(root+'/performance-release-final/summary.json');
assert.equal(initialClean.runs,24);assert.equal(releaseHome.runs,20);assert.equal(releaseHome.trials,5);
const desktopExpansion=read(root+'/performance-desktop-expansion/summary.json');assert.equal(desktopExpansion.runs,12);assert.equal(desktopExpansion.trials,3);
const perf={medians:[...releaseHome.medians,...initialClean.medians.filter(r=>r.route!=='/'),...desktopExpansion.medians]};
const confirmation=read(root+'/performance-home-confirmation/summary.json'),actualHome=read(root+'/performance-home-actual/summary.json');
assert.equal(confirmation.runs,6);assert.equal(actualHome.runs,6);
const invariants=read(root+'/invariants.json'),keywords=read(out+'/keyword-reconciliation.json'),a11y=[...read(root+'/after/accessibility.json'),...read(root+'/home-verification.json').filter(r=>r.stage==='after'&&r.width===390)];
for(const url of ['/'])if(!changed.some(r=>r.url==='https://onsiteitdesk.com'+url))changed.push({url:'https://onsiteitdesk.com'+url,textChanged:false,addedLinks:0,removedLinks:0,renderContainmentChanged:true});
fs.writeFileSync(out+'/changed-urls.csv','URL,Visible text changed,Added body links,Removed body links,Render containment changed\n'+changed.map(r=>[r.url,r.textChanged,r.addedLinks,r.removedLinks,!!r.renderContainmentChanged].join(',')).join('\n')+'\n');
const comparisons=[];
for(const baseline of perf.medians.filter(r=>r.target==='baseline')){
 const candidate=perf.medians.find(r=>r.target==='candidate'&&r.locale===baseline.locale&&r.route===baseline.route);
 comparisons.push({route:baseline.route,locale:baseline.locale,method:baseline.route==='/'?'actual browser':'simulated',baseline,candidate,scoreDelta:candidate.score-baseline.score,lcpDeltaPercent:100*(candidate.lcp/baseline.lcp-1),tbtDeltaPercent:100*(candidate.tbt/baseline.tbt-1)});
}
fs.writeFileSync(out+'/performance-comparison.json',JSON.stringify({final:comparisons,simulatedHomeConfirmation:confirmation,actualHomeConfirmation:actualHome},null,2));
const fmt=(x,d=0)=>Number(x).toFixed(d),seconds=x=>fmt(x/1000,2);
const performanceTable=comparisons.map(r=>`| ${r.route==='/'?'Homepage':r.route.includes('desktop-euc')?'Desktop':'Endpoint'} ${r.locale.toUpperCase()} (${r.method}) | ${r.baseline.score} → ${r.candidate.score} | ${seconds(r.baseline.lcp)} → ${seconds(r.candidate.lcp)} | ${fmt(r.baseline.tbt)} → ${fmt(r.candidate.tbt)} | ${seconds(r.baseline.fcp)} → ${seconds(r.candidate.fcp)} | ${fmt(r.baseline.cls,3)} → ${fmt(r.candidate.cls,3)} | ${seconds(r.baseline.speedIndex)} → ${seconds(r.candidate.speedIndex)} |`).join('\n');
const flagged=comparisons.filter(r=>r.scoreDelta<=-5||(r.lcpDeltaPercent>10&&r.candidate.lcp-r.baseline.lcp>200)||(r.tbtDeltaPercent>15&&r.candidate.tbt-r.baseline.tbt>150)||(r.candidate.fcp/r.baseline.fcp>1.15&&r.candidate.fcp-r.baseline.fcp>200)||(r.candidate.speedIndex/r.baseline.speedIndex>1.15&&r.candidate.speedIndex-r.baseline.speedIndex>500)||(r.candidate.cls>0.1&&r.candidate.cls-r.baseline.cls>0.02));
const releaseStatus=flagged.length?'Performance acceptance remains OPEN: '+flagged.map(r=>(r.route==='/'?'Homepage':r.route.includes('desktop-euc')?'Desktop':'Endpoint')+' '+r.locale.toUpperCase()).join(', ')+'. Do not deploy as a passing performance release.':'No material regression observed under the documented lab thresholds. Low absolute scores and measurement variability remain limitations; production approval is still required.';
const performanceAssessment=comparisons.map(r=>{
 const label=(r.route==='/'?'Homepage':r.route.includes('desktop-euc')?'Desktop':'Endpoint')+' '+r.locale.toUpperCase();
 const regressions=[];
 if(r.scoreDelta<=-5)regressions.push('score down '+Math.abs(r.scoreDelta)+' points');
 if(r.lcpDeltaPercent>10&&r.candidate.lcp-r.baseline.lcp>200)regressions.push('LCP up '+fmt(r.lcpDeltaPercent)+'%');
 if(r.tbtDeltaPercent>15&&r.candidate.tbt-r.baseline.tbt>150)regressions.push('TBT up '+fmt(r.tbtDeltaPercent)+'%');
 if(r.candidate.fcp/r.baseline.fcp>1.15&&r.candidate.fcp-r.baseline.fcp>200)regressions.push('FCP increase exceeds 15% and 200ms');
 if(r.candidate.speedIndex/r.baseline.speedIndex>1.15&&r.candidate.speedIndex-r.baseline.speedIndex>500)regressions.push('Speed Index increase exceeds 15% and 500ms');
 if(r.candidate.cls>0.1&&r.candidate.cls-r.baseline.cls>0.02)regressions.push('CLS exceeds 0.1 and increases more than 0.02');
 return '- '+label+': '+(regressions.length?'requires performance review ('+regressions.join('; ')+').':'no material regression under the documented comparison thresholds (score drop of at least 5, LCP increase >10% and >200ms, TBT increase >15% and >150ms, FCP increase >15% and >200ms, Speed Index increase >15% and >500ms, or CLS >0.1 with an increase >0.02).');
}).join('\n');
const confirmationTable=[['Simulated confirmation',confirmation],['Actual browser throttling',actualHome]].map(([label,result])=>{
 const b=result.medians.find(r=>r.target==='baseline'),a=result.medians.find(r=>r.target==='candidate');
 return `| ${label} | ${b.score} to ${a.score} | ${seconds(b.lcp)} to ${seconds(a.lcp)} | ${fmt(b.tbt)} to ${fmt(a.tbt)} | ${seconds(b.fcp)} to ${seconds(a.fcp)} | ${fmt(b.cls,3)} to ${fmt(a.cls,3)} | ${seconds(b.speedIndex)} to ${seconds(a.speedIndex)} |`;
}).join('\n');
const categories=[
 ['Smart Hands / Remote Hands','Approved MSP runbooks, remote authorization, spare parts, stop conditions and evidence; DC/network/operator links.'],
 ['Desktop / EUC','Windows rollout and one-off deskside scope, imaging/backup responsibilities, bilingual coordination and white-label helpdesk tickets; Endpoint, project and L1 links.'],
 ['Data Center','Independent field support, facility access, lifting/safety and customer authorization; operator and maintenance evidence links.'],
 ['Network','Approved switch/router/firewall/AP replacement, parts, port map, remote configuration ownership, rollback and acceptance; cabling and actual network cases.'],
 ['IT Field Services','MSP work-order intake, engineer/language match, execution and client-validated handover; coverage, partner, booking and vendor links.'],
 ['Rack & Stack','Rack elevation, rail compatibility, weight/lifting, labels and authorized power/patch plan on the existing DC page; existing rack guide/readiness retained.'],
 ['Decommissioning','Physical removal/inventory/handover distinct from separately verified certified wiping/disposal; recipient, media and transport inputs.'],
 ['Structured Cabling / Fiber','Existing tracing, labeling, copper/fiber patching and migration checks; qualifications review for construction/testing; reciprocal live guide links.'],
 ['Hardware Break-Fix','Server/storage at DC, network devices at Network and PCs/peripherals at Desktop; compatible parts, RMA, authorization and verification, no stock/OEM guarantee.'],
 ['Engineer Dispatch','Ticket-based request, preferred engineer subject to confirmation, skills/language/window/site inputs; existing booking and directory intents retained.'],
 ['Emergency Support','24/7 request intake on the field service page, severity/access/parts inputs, conditional ETA and nationwide availability; no guaranteed arrival or SLA.'],
 ['Procurement','SKU/condition/quantity/compatibility/warranty/destination/window; written supplier terms; sourcing, shipping/import and installation scopes separated.'],
 ['Microsoft Endpoint','Customer-managed Windows staging, Intune enrollment and Autopilot checks; authorization/licensing/admin boundaries, product fit, Desktop and real prior-experience links.'],
 ['AV / Workplace','Meeting-room camera/microphone/display checks, approved swaps, remote technical lead and test call; platform fit confirmed; Desktop/Network/Endpoint links.'],
];
const report=`# Onsite IT Desk — consolidated local SEO, AEO and GEO release candidate

Status: ${releaseStatus}

Prepared ${new Date().toISOString()}. Local branch: seo/master-aeo-geo-20261231. Baseline: 6d3f88f7105217cb395c4189282294557f0a733c. No commit, push, deployment, CMS write, public-profile edit, indexing submission or purchase performed for this candidate.

The three supplied Space reports were read in full, including Section K: [master audit](https://chatgpt.com/space/page_0b75f61b7ec0819184b1e7060186cf29), [Desktop audit](https://chatgpt.com/space/page_1ba81f69ae9081918a10e7d7ce49aff3), [indexing tracker](https://chatgpt.com/space/page_16666bd1a0b08191bbf8a86067055cef). Implementation follows the later master audit and the owner's confirmed $39/$49/$69 public tiers. Existing high-performing service titles/H1s and the approved homepage design are preserved. Only the Endpoint and cabling pairs receive new search titles. The commercial-synonym follow-up also refines Desktop descriptions while preserving its approved title and H1. All route identities remain unchanged.

| Category | Implemented improvement |
|---|---|
${categories.map(([name,change])=>'| '+name+' | '+change+' |').join('\n')}

Fourteen new buyer question/answer pairs are authored in English and Korean using the existing guidance layout. Scope, quotation inputs, conditional coverage and truthful capability boundaries are visible, server-rendered text. No new service/city pages, JavaScript dependencies, client components, images, fonts, visual effects or homepage sections were added. Browser-native content-visibility containment defers layout of the below-fold guidance section and English homepage engineer roster until needed, following the site's existing performance pattern; content and links remain server-rendered. Existing experience attribution remains intact; no clients, reviews, certifications or outcomes were fabricated.

## Keyword strategy

All [230 original mappings](../2026-12-22/keyword-matrix.csv) are unchanged. Original CSV SHA-256: ${keywords.original_sha256}. All 280 report candidates were reviewed: 84 exact overlaps retained, 136 non-exact variants merged into existing buyer/task intents, 59 candidates grouped into Endpoint/AV/cabling specialist coverage, and one standalone logistics candidate held because that capability is not verified. The 59 phrases are not 59 new standalone targets or literal copy requirements. The reviewed set resolves to ${keywords.semantic_clusters} localized intent/owner groups; the original 230 rows remain the protected base of the expanded release matrix. Geographic, education, brand, IMACD and recruitment-ambiguous historic mappings were preserved; new copy prioritizes corporate service inquiries. No volume/difficulty estimates or hidden keyword content were added.

- [All 280 researched candidates](researched-candidates.csv)
- [Per-candidate decision and condition](candidate-decisions.csv)
- [Deduplicated intent/owner strategy](semantic-cluster-strategy.csv)
- [Reconciliation counts and source hash](keyword-reconciliation.json)

## Commercial synonym extension in the same candidate

The additional desktop gap and five competitor pages were reviewed. [Competitor findings and metadata evaluation](competitor-commercial-review.md) document direct source links, evidence limits and the decision to preserve the approved Desktop title/H1. The proposed replacements are retained as future evidence-based options; the exact commercial phrase is now a visible H2. Desktop descriptions and existing commercial sections now explain IT desktop services, deskside services, workplace IT, enterprise device deployment, bilingual L1/L2 coordination and project-based desktop outsourcing with white-label MSP execution and conditional nationwide dispatch.

[Expanded keyword matrix](keyword-matrix-expanded.csv): 378 query mappings, comprising the unchanged 230 original rows plus 148 selected variants, including 44 Desktop-related variants. This is query coverage under existing owners, not 148 new semantic targets or demand estimates. [112 modifier reviews](commercial-modifier-review.csv) cover all 14 categories; [variant decisions](commercial-variation-decisions.csv) group them into 35 localized intent/owner labels, with broad solutions and recruitment/staffing implications held or qualified. These labels overlap the previous portfolio intents and are not added to the earlier 87 groups as new targets. [Server-rendered vocabulary audit](commercial-onpage-gap-analysis.json) checks each category owner in both languages; word occurrence is not treated as ranking evidence. No new landing pages or city pages are created.

## URLs, metadata and internal links

${changed.length} existing URLs are affected: 38 change visible text, body links or metadata, and the English homepage receives only offscreen roster render containment; Korean behavior is preserved. All routes share the updated stylesheet asset, whose new selector only matches the English homepage. Exact absolute URLs: [changed-urls.csv](changed-urls.csv). Exact source titles and descriptions before/after: [metadata-before-after.json](metadata-before-after.json). Six URLs change metadata: Endpoint EN/KO and cabling EN/KO titles/descriptions, plus Desktop EN/KO descriptions only; successful Smart Hands, Desktop, Network, DC/rack and decommissioning titles remain intact.

The eight required localized directed links are present in server-rendered main content: Endpoint → Intune guide → Endpoint, and Cabling → fiber guide → Cabling, in EN and KO. Associations are additive, deduplicated and subject to the existing approved/publication-date filter, with the matching guide prioritized ahead of the four-resource limit. The CMS content itself is unchanged. On the generic service template, practical-resource links now follow the technical guidance rather than preceding the main scope, keeping the async resource block out of that early flow. Contextual links connect relevant services, real experience notes, engineer profiles and industry pages; relevant cases now link back to their service owners. Engli's existing L1 profile receives a Desktop return link without changing skills, prices or personal history. Exact additions/removals: [internal-link-changes.json](internal-link-changes.json). Existing associations remain intact; resource ordering can change where the specialist guide is prioritized.

## Verification

- Production builds completed for the unchanged baseline and candidate with identical process-only BLOG_PUBLICATION_APPROVED=true. Live Supabase read-only checks verify the source payload. Repeatable route, screenshot and performance checks use identical ignored local copies of that payload via the existing mock provider; transient live CMS network latency is excluded. Saved environment files were not changed. Local preview noindex and empty preview sitemap remain intentional.
- TypeScript and ESLint pass. Pricing: 12 approved-tier combinations and 81 package/calculator combinations pass; travel cap, unapproved-charge safeguards and partner terms retained. Request validation and mocked email-provider tests pass without sending enquiries. Twenty localized shared engineer views pass.
- ${after.rows.length}/${after.rows.length} public sitemap routes return 200 locally in both versions, with one H1, title/description, exact production canonical and reciprocal EN/KO/x-default hreflang. Every detected JSON-LD block parses; graph IDs and schema generation code are preserved. No new review, rating, storefront or AI-only markup.
- ${new Set(after.rows.flatMap(r=>r.anchors.filter(h=>h.startsWith('/')&&!h.startsWith('//')).map(h=>h.split(/[?#]/)[0]))).size} unique internal targets checked; no broken targets. Required reciprocal main-body links pass. Canonicals/hreflang compare unchanged across all public URLs.
- ${a11y.length} affected mobile routes checked with axe WCAG A/AA rules, with ${a11y.reduce((n,r)=>n+r.violations.length,0)} automated violations. All 52 affected service/guide/homepage language/viewport views have no horizontal overflow. Native links use existing focus behavior; automated accessibility checks are not a full assistive-technology audit.
- Protected source checks cover ${invariants.preserved.length} files, including homepage, routes, pricing, indexing, sitemap/robots, publication and CMS logic, engineer records and schema generation. CMS remains revision ${invariants.cms.revision}, ${invariants.cms.articles} approved pairs (${invariants.cms.published} publication-date-eligible at ${invariants.asOf}), payload SHA-256 ${invariants.cms.payloadDigest}; zero writes. Two additional existing scheduled article pairs became eligible between December 31 and January 2 without a CMS change; both versions use the same current inventory. Sitemap publication fixtures verify draft/future exclusion and bilingual alternates; production-target mutation guards pass before network access.
- Browser booking/pricing checks verify estimate arithmetic and named-engineer selection with POST requests blocked. RSS feeds remain direct 200 responses and retain publication eligibility.

## Matched mobile performance

Five cold-cache homepage trials and three Endpoint/Desktop trials per target/language. Both versions use the same physical host and D: volume, Chrome/Lighthouse version, loopback HTTP, Next production mode, verified CMS snapshot and publication flag. Within each comparison, CPU/network/viewport/cache settings match and targets alternate each round. Homepage rows use actual browser CPU/network throttling after the final English-only containment fix; Endpoint rows use the earlier clean standard simulated mobile cohort because the added CSS selector applies only to the homepage. Scores across these two methods are not interchangeable. The table contains 44 audits: 20 homepage and 12 Endpoint audits from the initial implementation, plus 12 Desktop follow-up audits. Desktop compares the preceding consolidated local candidate against this synonym extension, under identical simulated settings. The homepage/Endpoint rows remain their original measurements and are not relabeled as tests of the later content build. Their source behavior is preserved; a direct comparison of both homepage locales confirms identical visible-text hashes, inline CSS hashes and initial script byte totals between the preceding and expanded candidates. Evidence: ../../verification/master-seo-2026-12-31/commercial-home-payload-check.json. The follow-up adds no images, fonts, dependencies or client components. Timestamps and all raw files are retained. Builds and other browser tests stop during measurement. Each score and metric is its own median across all valid trials, rather than one selected run. LCP/FCP/Speed Index are in seconds and TBT in milliseconds. This isolates local code/content changes with CMS network latency excluded; it does not compare HTTPS/CDN production transport with loopback. Historical production scores are not directly comparable. TBT is a lab proxy, not field INP.

| Page / language | Score before → after | LCP | TBT | FCP | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|
${performanceTable}

${performanceAssessment}

Raw final trials/settings: [performance-comparison.json](performance-comparison.json) and ../../verification/master-seo-2026-12-31/performance-release-final/summary.json and the Endpoint subset of performance-clean/summary.json. Earlier diagnostic cohorts under performance/, performance-final/, performance-devtools/ and performance-devtools-final/ are excluded from acceptance. The original baseline worktree contained a copied generated-build archive that Tailwind scanned, inflating its CSS from 234,970 to 275,399 bytes. That test setup error was corrected by moving the archive outside the source tree and rebuilding the unchanged baseline. Before the final containment fix, clean baseline CSS was 234,970 bytes and candidate CSS 235,030 bytes; the 60-byte difference was unused generated utility selectors. The final stylesheet additionally contains a narrowly scoped homepage engineer-roster containment rule and print override. Only clean cohorts support the comparison. Failed audits, where present, remain separately marked and are excluded. No 80-90 score guarantee is made. Existing hydration/main-thread costs and the previously documented production cache policy remain limitations; these were not redesigned in this content-focused candidate. Field Core Web Vitals remain unavailable in the supplied audit. Final matched results are assessed above; investigation details follow.

### English homepage investigation and corrective change

Before the final containment fix, the initial clean English homepage median was 65 to 60. A second three-trial simulated cohort, with both production artifacts outside the active repository on D:, returned 65 to 57. Three actual-browser-throttling trials per target returned 51 to 43. All cohorts are retained; the lower scores have not been excluded or replaced. Comparisons within a row use identical settings; scores from different throttling methods are not interchangeable.

| English homepage confirmation | Score before to after | LCP (s) | TBT (ms) | FCP (s) | CLS | Speed Index (s) |
|---|---:|---:|---:|---:|---:|---:|
${confirmationTable}

The approved homepage source is unchanged, and both versions have identical server-rendered homepage text, body links and 932 HTML elements. Initial script byte counts are equal; one emitted chunk differs in build-specific dynamic-import filenames and minifier variable names. Before the corrective change, CSS differed by 60 bytes of unused generated utility rules. No added homepage image/font request or map code was identified in the measured initial script list. These observations do not establish the cause of the slowdown. Traces show substantial existing style/layout and React main-thread work, and wide CPU-benchmark/run variation. The simulated paint model also differs from recorded first-paint timestamps, but the actual-throttling result prevents dismissing the issue as simulation alone.

Those pre-fix results failed the no-regression check and were not accepted. A narrow CSS change now applies content-visibility:auto only to the English homepage engineer section, with measured intrinsic size placeholders (952px desktop, 4300px mobile) and a print override. It defers offscreen section layout while retaining all six featured cards, ten directory engineers, server-rendered text, native anchors, rates and keyboard controls. English/Korean mobile/desktop scroll, directory keyboard open/close, card counts and accessibility checks pass. The approved homepage source, section order, photos and visual styling are unchanged.

Applying containment to both locales improved the English focused result (41 to 48) but the Korean result regressed (60 to 51). That universal rule was rejected. A separate Korean control without the new rule returned 44 to 44, LCP 4.80 to 5.02 seconds and TBT 1777 to 1361 ms. The final rule is therefore scoped to html[lang=en], retaining the Korean layout behavior. These observations support a targeted mitigation; they do not establish a single root cause for every run variation.

The final actual-throttling homepage results appear in the acceptance table above. They determine the final performance assessment; pre-fix cohorts remain diagnostic evidence rather than being overwritten. Raw confirmation settings/results remain under performance-home-confirmation/ and performance-home-actual/. There are 86 distinct valid audits across the clean investigation and final cohorts: 24 initial simulated, six simulated English confirmation, six actual English confirmation, 12 universal-containment homepage, six Korean pre-optimization control, 20 final locale-scoped homepage audits, and 12 Desktop synonym-extension audits. The six performance-home-optimized/ English files are resumed copies within the 12 universal-containment audits, not additional measurements. Two incomplete audits (one universal-containment and one final Korean trial) are retained as failed files and excluded because a requested numeric metric was missing. Both were retried without replacing any valid low-scoring run. Contaminated-control diagnostic cohorts remain excluded entirely.

Performance thresholds are review aids, not a field-CWV guarantee. Any final row flagged above remains a release blocker. No ranking or 80-90 Lighthouse guarantee is made.

The Desktop follow-up title/H1/image preservation check passes in both languages, along with 112 modifier decisions, the retained 230 mappings and all 148 new owner URLs, updated Desktop screenshots/axe, the full 138-route/canonical/hreflang/schema sweep and unchanged CMS/pricing safeguards. Its matched performance cohort is under ../../verification/master-seo-2026-12-31/performance-desktop-expansion/. Desktop before/after metadata and the approved-title decision are recorded in ../../verification/master-seo-2026-12-31/commercial-expansion-verification.json.

## Screenshots and evidence

[Before/after gallery](../../verification/master-seo-2026-12-31/review.html): 52 before and 52 after full-page screenshots across all ten service pairs, both specialist guide pairs and the homepage pair at 390px/1440px. Deferred sections/lazy photos are materialized for documentation only; performance testing uses unmodified pages. Raw routes, schema, link and accessibility evidence is under ../../verification/master-seo-2026-12-31/.

Application review files: [consolidated patch](consolidated-application.patch), [manifest](release-manifest.json). The patch covers ten application files and passes git apply --check against baseline 6d3f88f without modifying the Git index. Eight verification/reconciliation/report scripts and the audit outputs accompany it. Pre-existing unrelated files and credentials are excluded.

## Limitations and production checklist

No search visibility, AI citation, ranking, conversion or recrawl improvement is claimed from local tests. Existing optional image-metadata warnings and pending Google inspection states were not changed or resubmitted. New certifications, construction, specialist tools, tenant administration, inventory, disposal and case claims remain subject to verified evidence; standalone logistics is held. Directory corrections, genuine reviews and new approved case notes remain separate owner-controlled work.

1. Review the final matched results and any flagged row; a material unresolved regression blocks deployment.
2. Owner reviews this candidate, bilingual content, exact URLs/metadata and performance comparison; final production approval remains required.
3. Re-run the build/checks against the approved diff and confirm unchanged Supabase payload/schedules and production environment. Do not include pre-existing unrelated files or .env credentials in the release.
4. After approval only, create the consolidated commit, push and perform the authorized deployment. Retain baseline 6d3f88f as rollback reference; no database migration is involved.
5. Verify live EN/KO mobile/desktop, canonical/hreflang, sitemap/RSS/robots, booking/calculator, WhatsApp/emergency links, rates, profiles and matched performance; record commit/deployment IDs then.
6. Dot can use the existing GSC tracker to monitor the Korean Endpoint and already-queued guides, inspect newly published eligible guides under the established workflow, and compare nonbrand buyer queries after recrawl. Do not repeat accepted requests or restart the existing ProfilePage validation. No audit messages or indexing requests were sent by Codex.
`;
fs.writeFileSync(out+'/release-candidate-report.md',report);
const screenshotFiles=fs.readdirSync(root+'/after').filter(f=>f.endsWith('.png'));
fs.writeFileSync(root+'/review.html','<!doctype html><meta charset="utf-8"><title>SEO candidate before and after</title><style>body{font:16px system-ui;margin:24px;background:#eee}section{background:white;padding:16px;margin:24px 0}.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px}img{width:100%;height:650px;object-fit:contain;object-position:top;background:#fafafa}a{color:#153f76}</style><h1>Local SEO candidate: before / after</h1>'+screenshotFiles.map(f=>'<section><h2>'+f+'</h2><div class="pair">'+['before','after'].map(stage=>'<div><h3>'+stage+'</h3><a href="'+stage+'/'+f+'"><img loading="lazy" src="'+stage+'/'+f+'"></a></div>').join('')+'</div></section>').join(''));
console.log(JSON.stringify({changedUrls:changed.length,metadataUrls:metadata.length,linkPages:linkChanges.length,comparisons}));
