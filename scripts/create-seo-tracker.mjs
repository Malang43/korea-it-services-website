import fs from 'node:fs';
import routes from './audit-routes.cjs';
const out = 'verification/seo-2026-12-15';
const csv = rows => '\uFEFF' + rows.map(row => row.map(v => `"${String(v ?? '').replaceAll('"', '""')}"`).join(',')).join('\r\n') + '\r\n';
const phases = [
  ['Confirm ChatGPT Business Hub verification','Receive Google Business Profile approval','Complete Bing postal PIN verification','Submit website to Brave Search','Register Naver SmartPlace','Register KakaoMap Business if eligible','Create KakaoTalk Business Channel','Register Apple Business if eligible','Register Kompass Korea','Check The Manifest listing eligibility'],
  ['Audit Google Search Console indexing reports','Audit Bing Webmaster Tools indexing reports','Verify Naver Search Advisor','Test OAI-SearchBot accessibility','Test Claude-SearchBot accessibility','Test Googlebot and Bingbot accessibility','Review Google generative AI inclusion settings','Audit PerplexityBot accessibility','Check Netlify bot and firewall restrictions','Validate robots.txt and sitemap.xml','Verify IndexNow submissions','Check canonical URLs and redirects','Verify server-rendered HTML','Validate English and Korean hreflang','Audit structured data','Connect official public directory profiles'],
  ['Create individual indexable engineer profile pages','Assign unique primary keywords to each profile','Improve profile titles and meta descriptions','Add genuine engineering skills and qualifications','Add service region and language capabilities','Add hourly pricing and booking action','Add relevant approved project experience','Link profiles to corresponding service pages','Implement appropriate ProfilePage and Person schema','Publish engineer profile spotlight series'],
  ['Create dedicated blog and resources section','Publish initial eight technical articles','Create Korean versions of priority articles','Add engineer booking guides','Add original project case studies','Create IT support pricing guide','Develop useful service FAQs','Add internal links to engineer profiles','Add article authorship and publication dates','Submit new pages for indexing'],
  ['Collect public Clutch, GoodFirms and TechBehemoths URLs','Improve TechBehemoths EXO score','Complete all directory profiles','Request genuine customer reviews','Publish approved portfolio projects','Approach international MSP partnership programs','Acquire genuine partner website references','Publish LinkedIn technical articles','Publish Facebook service updates','Develop Korean Naver Blog presence'],
  ['Compare competitor domain history','Analyze competitor indexed pages','Analyze competitor backlinks','Compare competitor technical SEO','Identify competitor AI citation sources','Create commercial keyword gap analysis','Test ChatGPT recommendations','Test Claude recommendations','Test Gemini recommendations','Monitor Google and Bing impressions','Monitor AI referral traffic and booking conversions','Complete final technical and content audit'],
];
const evidence = new Map([
  ['1.2',['Completed','Google Business Profile verified, confirmed by business representative on 2026-12-15; dashboard not independently accessed.']],
  ['1.4',['Externally blocked','Official Brave submission form returned HTTP 200 but exposed no readable interactive content in the local browser check; no submission or receipt. Owner must use the official JavaScript form.']],
  ['6.3',['Externally blocked','No legitimate backlink/referring-domain dataset available; public outbound links and sitemap counts are not backlink measurements.']],
  ['6.5',['Externally blocked','Actual competitor citations require recorded AI-product search responses; authenticated product tests not available. Web search is not substituted for them.']],
  ['2.16',['In progress','Confirmed TechBehemoths company URL integrated in footer and Organization.sameAs. Clutch review URL labeled separately; GoodFirms/Clutch company URLs pending.']],
  ['5.1',['In progress','TechBehemoths company URL confirmed; Clutch provider ID 2792222 and review form confirmed; Clutch/GoodFirms company URLs pending.']],
  ['5.2',['In progress','Public profile consistency issues and official EXO improvement guidance documented; owner dashboard baseline needed.']],
  ['4.2',['Requires approval','Eight bilingual drafts prepared in content/articles.json; deliberately unpublished pending editorial/release approval.']],
  ['4.3',['Requires approval','All eight Korean translations prepared; business/technical language review and publication approval remain.']],
  ['4.4',['Requires approval','Booking guide and English-speaking engineer guide prepared in both languages.']],
  ['4.6',['Requires approval','Pricing guide prepared with approved rates and proposal labels for four/eight-hour packages.']],
  ['4.8',['In progress','Draft articles link approved engineer IDs; profile landing pages and service pages link each other locally.']],
  ['4.9',['In progress','Draft articles have explicit organization authorship and scheduled dates; Article/Breadcrumb schema ready. Existing historical guides retained.']],
  ['4.10',['Requires approval','IndexNow ownership endpoint and dry-run submission utility prepared; no new local URLs submitted before deployment.']],
  ['6.1',['In progress','Direct registry RDAP returned registration dates for 46 of 51 domains including own domain; not ownership or operating history.']],
  ['6.2',['In progress','43 competitor sitemap endpoints exposed XML; sitemap counts are discovery evidence, not indexed-page counts.']],
  ['6.4',['In progress','50 domain homepages and discovered service/resource/pricing samples audited; 46 homepage HTTP 200.']],
  ['6.6',['In progress','100-URL semantic reconciliation, 110 bilingual keyword candidates and current-page mapping prepared; volumes/backlinks unmeasured.']],
  ['2.4',['Completed','Homepage simulated user-agent GET: HTTP 200; robots permits search. Not authenticated crawler logs.']],
  ['2.5',['Completed','Homepage simulated user-agent GET: HTTP 200; robots permits search. Not authenticated crawler logs.']],
  ['2.6',['Completed','Googlebot and Bingbot simulated homepage GETs: HTTP 200; not crawler identity verification.']],
  ['2.8',['Completed','PerplexityBot simulated homepage GET: HTTP 200; not authenticated crawler logs.']],
  ['2.10',['Completed','robots.txt and sitemap.xml HTTP 200; XML parsed; 80 URLs crawled. GPTBot block preserved.']],
  ['2.12',['Completed','80 live canonical matches and 22 public legacy/origin redirect chains verified. New local routes also pass built canonical checks; final local HTTP rerun remains separate.']],
  ['2.13',['Completed','80 sitemap responses contain one server-rendered H1 and metadata.']],
  ['2.14',['Completed','80 production baseline pages pass reciprocal en/ko/x-default checks; 106 local built pages pass expected alternate URL checks.']],
  ['2.15',['In progress','All live JSON-LD parses; semantic eligibility validation remains. Local profiles add Person/ProfilePage.']],
  ['3.1',['In progress','20 EN/KO profile routes added locally; deployment and indexing remain pending.']],
  ['3.2',['In progress','Distinct name + approved specialization + region targets; search demand unmeasured.']],
  ['3.3',['In progress','Unique bilingual metadata implemented locally.']],
  ['3.4',['In progress','Approved public skills displayed; credentials appear only when verified. Missing credentials not invented.']],
  ['3.5',['In progress','Approved public regions/languages displayed on local landing pages.']],
  ['3.6',['In progress','Shared requestPricing rate calculation and preferred-engineer booking link implemented locally.']],
  ['3.7',['Requires approval','No newly approved project-to-person attribution supplied. Verified public experience displayed where available.']],
  ['3.10',['Requires approval','Profile landing pages and bilingual booking/profile content are prepared; spotlight publication needs editorial approval.']],
  ['4.5',['Requires approval','New original company case studies require genuine project records, attribution and client publication permission. Existing professional-history pages retained.']],
  ['5.5',['Requires approval','Portfolio publication requires approved attribution/customer permission; no new clients invented.']],
  ['5.8',['Requires approval','LinkedIn technical post copy prepared in external-authority-audit.md; no public post sent.']],
  ['5.9',['Requires approval','Facebook service update draft prepared; no public post sent.']],
  ['5.10',['Externally blocked','Korean Naver Blog introduction prepared; owner account/channel and publication approval needed.']],
  ['6.12',['In progress','Final local build, unit/offline HTML/CMS/sitemap and saved-file browser checks pass. Final HTTP/hydration/performance rerun blocked by automatic approval review.']],
  ['3.8',['In progress','Links derived from approved service IDs; local profile and article reference tests pass. Service pages link relevant approved profiles.']],
  ['3.9',['In progress','Local ProfilePage mainEntity links to Person; no invented ratings or affiliations.']],
  ['4.1',['In progress','Bilingual /blog/ with server-rendered search/categories, image cards, authors and dates implemented. Existing Insights retained. Local CLI/CMS read and publication gates tested.']],
  ['4.7',['Completed','Existing bilingual service-specific and pricing/travel FAQs reviewed and retained; approved rates/ceiling remain consistent. No FAQ-rich-result eligibility promised.']],
]);
evidence.set('4.1',['Locally implemented','Protected /admin/blog UI, bilingual CRUD/preview/image association/SEO/reference fields, Supabase private store, batch approval/daily queue, published search/categories/service links/sitemap and cache invalidation. See blog-cms-implementation-report.md; real account/runtime acceptance pending.']);
evidence.set('4.2',['Editorial approval pending','Eight improved bilingual drafts remain private; 09:00 Seoul batch queue and due-time integrity filters tested locally.']);
evidence.set('4.3',['Editorial approval pending','All eight Korean translations and metadata prepared; technical/language owner review pending.']);
evidence.set('4.6',['Editorial approval pending','Bilingual cost guide includes approved hourly rates, proposed USD472/1888 examples and separate expenses.']);
evidence.set('6.6',['Locally implemented','Commercial library/100-URL mapping retained; actual bilingual scope copy added across home, directory, service categories, location/pricing/partner/Insights; eight draft keyword fields and metadata. commercial-keyword-implementation-report.md.']);
evidence.set('6.12',['In progress','Local workflow/store/direct handler/pricing/publication regressions and build checks; final HTTP/hydration and real database/cache acceptance remain pending. browser-runtime-testing-instructions.md.']);
const ownerActions = {
 '1.1':'Open existing ChatGPT Business Hub profile and finish offered verification; return state/public URL, no codes.',
 '1.3':'Enter Bing Places postal PIN privately in existing listing; report approval state.',
 '1.4':'Submit canonical homepage through official Brave JavaScript form and retain receipt.',
 '1.5':'Check duplicate Naver SmartPlace listing, genuine registration certificate and eligibility.',
 '1.6':'Confirm KakaoMap physical location/category eligibility before claiming a place.',
 '1.7':'Create/claim authorized KakaoTalk business channel and supply public URL.',
 '1.8':'Verify Apple company and eligible location separately with supported evidence.',
 '1.9':'Complete eligible free Kompass registration; decline unnecessary paid promotion.',
 '1.10':'Supply actual Clutch company profile and locate corresponding Manifest listing.',
 '2.1':'Supply Search Console Pages/Sitemaps/performance exports for matching property and dates.',
 '2.2':'Supply Bing indexing, crawl, sitemap and performance exports.',
 '2.3':'Verify Naver Search Advisor ownership and supply collection/indexing diagnostics.',
 '2.7':'Review actual Search Console generative Search setting without relaxing training restrictions.',
 '2.9':'Inspect Netlify firewall/bot configuration and matching request logs; do not change unproven restrictions.',
 '2.11':'After approved release, verify IndexNow ownership key and authorize submission; receipt is not indexing.',
 '2.16':'Provide exact GoodFirms and Clutch public company URLs; TechBehemoths already integrated locally.',
 '5.1':'Provide missing exact public Clutch and GoodFirms URLs; review form is separate.',
 '5.2':'Provide real EXO baseline and genuine profile evidence; reconcile pricing/team/year.',
 '5.3':'Confirm legal/display name, true team size/founding year and correct directory rates/services.',
 '5.4':'Authorize genuine customer review requests; no invented reviews or unsolicited messages sent.',
 '5.5':'Provide approved project attribution/customer publication permission.',
 '5.6':'Approve genuine MSP partnership shortlist and outreach text before any message is sent.',
 '5.7':'Supply genuine existing partner references or authorize outreach; no fabricated backlinks.',
 '5.8':'Review prepared LinkedIn draft and authorize publication.',
 '5.9':'Review prepared Facebook draft and authorize publication.',
 '5.10':'Establish authorized Naver Blog; review Korean draft and approve publication.',
 '6.2':'Provide verified indexed-page measurements; sitemap inventory is not actual index count.',
 '6.3':'Provide authorized backlink export/dataset; no paid tool activated.',
 '6.5':'Run actual product tests and capture exact citations using prepared baseline sheet.',
 '6.7':'Run search-enabled ChatGPT trials with model/account/date and saved citations.',
 '6.8':'Run search-enabled Claude trials with model/account/date and saved citations.',
 '6.9':'Run search-enabled Gemini trials; supply original failed URL/time/error for diagnosis.',
 '6.10':'Supply comparable Google/Bing performance exports; unknown metrics remain unknown.',
 '6.11':'Approve analytics/consent configuration and supply real referral/inquiry outcome data.',
 '6.12':'Complete permitted manual HTTP/hydration and real CMS/cache acceptance before release approval.'
};
const rows = [['ID','Phase','Task','Implementation status','Evidence','Remaining dependency','Required owner action','Production readiness','Verification scope','Checked date']];
phases.forEach((tasks,p) => tasks.forEach((task,i) => {
 const id=`${p+1}.${i+1}`;
 const external=p===0&&i!==9||p===1&&[0,1,2,6,8,10,15].includes(i)||p===4||p===5&&[6,7,8,9,10].includes(i);
 let [status,note]=evidence.get(id)||[external?'Externally pending':'Pending',external?'Account/report/public evidence unavailable; no external completion asserted.':'See existing local implementation evidence; task completion not asserted.'];
 let dependency='Consolidated release approval and final permitted runtime acceptance';
 let owner=ownerActions[id]||'Review local changes and applicable content; release only after final acceptance.';
 let ready='Local only; not deployed',scope='Local implementation / offline tests';
 if(status==='Externally blocked'||status==='Externally pending'||ownerActions[id]&&[0,4,5].includes(p)){
  dependency='Owner account, genuine evidence, external service action or authorized test access';ready='External verification pending';scope='Public/representative evidence only; account not accessed';
 }
 if(status==='Requires approval'||status==='Editorial approval pending'){
  dependency='Genuine source facts/technical and Korean review/publication permission; release approval';owner='Approve exact content and attribution; do not publish unreviewed drafts.';ready='Private draft / permission pending';
 }
 if(p===2&&!['3.7','3.10'].includes(id)){status='Locally implemented';note+=' Final release and HTTP acceptance pending.';}
 if(id==='4.1'){dependency='Free Supabase project/SQL/secrets and permitted real integration/cache/browser acceptance';owner='Follow blog-automation-user-guide.md; configure Free project and generated administrator key; review drafts.';}
 if(id==='1.2'){status='Verified by representative';dependency='None for verification; ongoing listing maintenance';owner='Keep the verified existing listing current; no repeat verification requested.';ready='Verification confirmed by representative';scope='Representative confirmation; dashboard not accessed';}
 if(id==='1.10'){status='Eligibility reviewed';note='Official Clutch guidance reviewed; actual Manifest/company URLs remain unverified.';}
 if(id==='6.1'||id==='6.4'){dependency='No further independent sampling required; authenticated metrics/logs remain separate';owner='Review research limitations; provide additional evidence only for unresolved metrics.';ready='Research complete within stated sample';scope='Completed public sample; not rankings/backlink/index proof';}
 if(['2.4','2.5','2.6','2.8'].includes(id)){dependency='Genuine source-verified crawler logs and production firewall evidence';owner='Provide matching Netlify request logs; authenticate source IP using official guidance.';ready='Simulated HTTP accessibility only';scope='Existing five-UA homepage HTTP200 baseline; not genuine crawler verification';}
 rows.push([id,p+1,task,status,note,dependency,owner,ready,scope,'2026-12-15']);
}));
rows[0].push('Local work','Live integration','External account verification','Editorial approval','Browser acceptance','Production dependency');
for(const row of rows.slice(1)){
 const id=row[0],phase=Number(row[1]);
 const external=['1','5'].includes(String(phase))||['2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8','2.9','2.11','2.16','6.2','6.3','6.5','6.7','6.8','6.9','6.10','6.11'].includes(id);
 const cms=['4.1','4.2','4.3','4.4','4.6','4.8','4.9','6.12'].includes(id);
 const editorial=['3.7','3.10','4.2','4.3','4.4','4.5','4.6','4.8','4.9','5.4','5.5','5.6','5.7','5.8','5.9','5.10'].includes(id);
 const browser=phase===3||phase===4||['2.10','2.12','2.13','2.14','2.15','6.12'].includes(id);
 row.push(external?'Preparation/public evidence complete within stated scope; account outcome separate':phase===4?'Local CMS/content preparation implemented; public publication not completed':'See implementation evidence; existing completed local work preserved',cms?'Pending development project configuration and real CRUD/cache acceptance':'Not a CMS integration task',id==='1.2'?'Representative-confirmed verified':external?'Pending owner account/evidence where identified':'Not required for this local implementation',editorial?'Pending genuine facts/technical/Korean/publication approval':'No new article approval required',browser?'Final HTTP/hydration acceptance pending policy-permitted owner preview':'No new page-runtime test required',phase===1||phase===5?'External action separate; website integration later requires release approval':'No commit/push/deployment; consolidated release approval pending for code/content');
 if(id==='4.1')row[4]+=' Added modern secret-key support, 1-30 draft-only JSON import, versioned migration/security assertions and a guarded live-development harness. Current connection/schema/key state is recorded in supabase-development-connection-report.md; full live acceptance remains pending.';
 if(id==='4.2')row[4]+=' All eight now have genuine first-party/manufacturer sources, matching approved engineer links and sixteen private SEO review previews.';
 if(id==='6.12')row[4]+=' Latest release report: final-deployment-readiness-report.md; six dependency classes recorded separately for all68 tasks.';
}
// Keep regenerated trackers aligned with actual sanitized development evidence.
const acceptancePath=`${out}/live-cms-acceptance.json`;
if(fs.existsSync(acceptancePath)){
 const acceptance=JSON.parse(fs.readFileSync(acceptancePath,'utf8'));
 if(acceptance.status==='passed'&&acceptance.publishableAuthenticationStatus===200){
  for(const row of rows.slice(1)){
   if(['4.1','4.2','4.3','4.4','4.6','4.8','4.9','6.12'].includes(row[0]))row[11]='Real development database/provider/anonymous-permission suite passed; HTTP/editor-session/Next cache acceptance pending';
   if(row[0]==='4.1'){
    row[4]='Real bilingual CRUD,7/30 scheduling, pre-publication exclusion, due retrieval, withdrawal, stale-write rejection, valid-key anonymous table/read/write RPC denial and original draft restoration passed. See supabase-live-integration-report.md.';
    row[5]='Permitted HTTP/hydration/editor-session and Next/Netlify cache acceptance; editorial and release approval';
    row[6]='Complete permitted local runtime acceptance and editorial review; no further key correction required.';
   }
  }
 }
}
const browserEvidencePath=`${out}/cms-browser/results.json`;
if(fs.existsSync(browserEvidencePath)){
 const browserEvidence=JSON.parse(fs.readFileSync(browserEvidencePath,'utf8'));
 if(browserEvidence.status==='passed'&&browserEvidence.restoration?.originalArticlesUnchanged){
  for(const row of rows.slice(1)){
   if(['2.15','2.16','4.8','4.9'].includes(row[0]))row[3]='Locally implemented; runtime/release pending';
   if(['6.1','6.4'].includes(row[0]))row[3]='Research complete within public sample';
   if(row[14].startsWith('Final HTTP'))row[14]='Actual local CMS/blog HTTP/hydration/editor/mobile/cache passed; other routes retain prior evidence; Netlify runtime post-release';
   if(row[11].startsWith('Real development'))row[11]='Real database and actual local HTTP/browser/cache suites passed; actual Netlify CDN/XML remains post-release';
   if(['4.1','6.12'].includes(row[0])){
    row[4]+=' Actual runtime evidence: verification/seo-2026-12-15/cms-browser/results.json; original8 unchanged drafts.';
    row[5]='Editorial approval; external account evidence where applicable; production configuration/credits, final release authorization and post-release Netlify smoke checks';
    row[6]='Review the original articles and consolidated release report; no repeated local server acceptance needed unless changes justify it.';
   }
  }
 }
}
fs.writeFileSync('seo-implementation-tracker.csv',csv(rows));
const proposed = JSON.parse(fs.readFileSync(`${out}/roadmap.json`,'utf8'));
// Semantic reconciliation belongs to reconcile-seo-roadmap.mjs; do not overwrite it.
const profiles = routes.filter(r=>r.slug.startsWith('engineers/'));
fs.writeFileSync('engineer-profile-seo-keywords.csv',csv([['URL','Primary EN target','Primary KO target','EN description','KO description','Status'],...profiles.map(r=>[`/${r.slug}/`,r.title.en,r.title.ko,r.description.en,r.description.ko,'Implemented locally; publication pending'])]));
console.log(JSON.stringify({tasks:rows.length-1,roadmap:proposed.length-1,profiles:profiles.length}));
