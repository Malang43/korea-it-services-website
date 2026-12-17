import fs from 'node:fs';
import {parseEnv} from 'node:util';
import {createHash} from 'node:crypto';
const env=parseEnv(fs.readFileSync('.env.local','utf8')),out='verification/professional-refinement';
fs.mkdirSync(out,{recursive:true});
const key=env.SUPABASE_SECRET_KEY||env.SUPABASE_SERVICE_ROLE_KEY;
if(!key||!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(env.SUPABASE_URL||''))throw new Error('Missing local database configuration; credentials omitted');
const headers={apikey:key};if(!key.startsWith('sb_secret_'))headers.Authorization=`Bearer ${key}`;
async function read(){const response=await fetch(`${env.SUPABASE_URL}/rest/v1/blog_store?id=eq.main&select=revision,payload`,{headers,cache:'no-store',signal:AbortSignal.timeout(15000)});if(!response.ok)throw new Error(`Read-only database request HTTP ${response.status}; credentials omitted`);const rows=await response.json();if(rows.length!==1)throw new Error('Expected one editorial store');return rows[0];}
const before=await read(),articles=before.payload.articles,scheduled=articles.filter(a=>a.status==='approved'&&a.publishAt).sort((a,b)=>Date.parse(a.publishAt)-Date.parse(b.publishAt));
const kst=value=>value?new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',dateStyle:'medium',timeStyle:'long'}).format(new Date(value)):'';
const report={checkedAt:new Date().toISOString(),method:'Two read-only GET requests; no database mutations',revision:before.revision,totalArticles:articles.length,languageVersions:articles.reduce((n,a)=>n+['en','ko'].filter(l=>a[l]).length,0),drafts:articles.filter(a=>a.status==='draft').length,approved:articles.filter(a=>a.status==='approved').length,scheduled:scheduled.length,firstScheduledKST:kst(scheduled[0]?.publishAt)||null,schedule:before.payload.schedule,localPublicationGate:env.BLOG_PUBLICATION_APPROVED==='true',localCmsProvider:env.CMS_PROVIDER||null,calendar:articles.map((a,i)=>({day:i+1,slug:a.slug,englishTitle:a.en?.title,koreanTitle:a.ko?.title,status:a.status,publicationKST:kst(a.publishAt)||'Not scheduled'}))};
const after=await read(),digest=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');report.unchanged=digest(before)===digest(after);if(!report.unchanged)throw new Error('Editorial store changed during read; inspect concurrent activity');
fs.writeFileSync(`${out}/live-blog-readonly.json`,JSON.stringify(report,null,2));
fs.mkdirSync('verification/final-release',{recursive:true});
fs.writeFileSync('verification/final-release/live-editorial-store.json',JSON.stringify(before,null,2));
const csv=v=>'"'+String(v??'').replaceAll('"','""')+'"';fs.writeFileSync('current-live-blog-calendar.csv',[['Day','Slug','English title','Korean title','Status','Publication KST'],...report.calendar.map(r=>[r.day,r.slug,r.englishTitle,r.koreanTitle,r.status,r.publicationKST])].map(r=>r.map(csv).join(',')).join('\n')+'\n');
console.log(JSON.stringify({...report,calendar:undefined},null,2));
