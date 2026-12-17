import fs from 'node:fs';
import {parseEnv} from 'node:util';
const names=['SUPABASE_URL','SUPABASE_SECRET_KEY','SUPABASE_SERVICE_ROLE_KEY','SUPABASE_PUBLISHABLE_KEY','CMS_TEST_PROJECT_REF','CMS_ENVIRONMENT','CMS_PROVIDER'];
const text=fs.readFileSync('.env.local','utf8'),local=parseEnv(text),counts={};
for(const line of text.split(/\r?\n/)){const match=line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=/);if(match){const name=match[1].toUpperCase();counts[name]=(counts[name]||0)+1;}}
const record={checkedAt:new Date().toISOString(),scope:'Fresh local-file read; no credentials, headers, URLs or raw response bodies logged',duplicateNames:Object.keys(counts).filter(n=>counts[n]>1),inheritedOverrides:names.filter(n=>process.env[n]!==undefined&&process.env[n]!==local[n]),checks:[]};
// Test processes deliberately reload the current local file, overriding inherited CMS values.
for(const name of names){if(local[name]!==undefined)process.env[name]=local[name];else delete process.env[name];}
try{
 const url=new URL(local.SUPABASE_URL);
 if(url.protocol!=='https:'||!/^[a-z0-9]+\.supabase\.co$/.test(url.hostname)||url.pathname!=='/'||url.username||url.password||local.CMS_ENVIRONMENT!=='development'||url.hostname.split('.')[0]!==local.CMS_TEST_PROJECT_REF||record.duplicateNames.length)throw new Error('Invalid local development target or duplicate definitions');
 const secret=local.SUPABASE_SECRET_KEY||local.SUPABASE_SERVICE_ROLE_KEY,publishable=local.SUPABASE_PUBLISHABLE_KEY;
 if(!secret||!publishable)throw new Error('Missing local keys');
 const headers=key=>({apikey:key,...(!key.startsWith('sb_')?{Authorization:`Bearer ${key}`}:{})});
 for(const [name,path,key,options={}]of [
  ['Server Data API authentication','/rest/v1/',secret],
  ['Server CMS table','/rest/v1/blog_store?id=eq.main&select=revision,payload',secret],
  ['Server public projection','/rest/v1/rpc/read_public_blog_store',secret],
  ['Publishable-key project authentication','/auth/v1/health',publishable],
  ['Anonymous CMS table denial','/rest/v1/blog_store?id=eq.main&select=revision',publishable],
  ['Anonymous public projection denial','/rest/v1/rpc/read_public_blog_store',publishable]
 ]){
  const request=new Request(url.origin+path,{...options,headers:{...headers(key),...(options.body?{'Content-Type':'application/json'}:{})},redirect:'error',signal:AbortSignal.timeout(15000)});
  if(key===publishable)record.publishableRequestAudit={headerNames:[...request.headers.keys()],apikeyMatchesLoadedValue:request.headers.get('apikey')===publishable,authorizationAbsent:!request.headers.has('authorization'),originMatchesConfiguredProject:new URL(request.url).origin===url.origin,redirectsRejected:request.redirect==='error'};
  const response=await fetch(request);
  const item={check:name,status:response.status};
  try{const body=await response.json();if(!response.ok){if(/^[A-Z0-9]{4,12}$/.test(body.code||''))item.errorCode=body.code;else if(/invalid api key/i.test(String(body.message||'')))item.classification='Invalid API key';}
   if(response.ok&&name==='Server CMS table'&&Array.isArray(body)){item.rows=body.length;item.articles=body[0]?.payload?.articles?.length;item.unapprovedDrafts=body[0]?.payload?.articles?.filter(a=>a.status==='draft'&&!a.approvalDigest).length;}
   if(response.ok&&name==='Server public projection'&&Array.isArray(body))item.approvedRecords=body.length;
  }catch{}
  record.checks.push(item);
 }
 const checks=record.checks;
 record.status=checks.slice(0,4).every(c=>c.status===200)&&checks.slice(4).every(c=>[401,403].includes(c.status)&&c.errorCode==='42501')?'passed':'requires investigation';
}catch{record.status='preflight failed';record.reason='Review local target, definitions and connection; no sensitive error payload retained';}
fs.mkdirSync('verification/seo-2026-12-15',{recursive:true});
fs.writeFileSync('verification/seo-2026-12-15/supabase-connection-preflight.json',JSON.stringify(record,null,2)+'\n');
console.log(JSON.stringify(record,null,2));if(record.status!=='passed')process.exitCode=1;
