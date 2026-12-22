import fs from 'node:fs';
import {parseEnv} from 'node:util';
const out='seo-audit-reports/2026-12-22/evidence/blog-inventory.json';
const env=parseEnv(fs.readFileSync('.env.local','utf8'));
const key=env.SUPABASE_SECRET_KEY||env.SUPABASE_SERVICE_ROLE_KEY;
const result={checkedAt:new Date().toISOString(),method:'Read-only authenticated GET of editorial store; export limited to article titles, topics and publication status. No credentials or customer data exported.',articles:[]};
if(!key||!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(env.SUPABASE_URL||''))result.unavailable='No configured read access';
else{
 const headers={apikey:key};if(!key.startsWith('sb_secret_'))headers.Authorization=`Bearer ${key}`;
 try{
  const r=await fetch(`${env.SUPABASE_URL}/rest/v1/blog_store?id=eq.main&select=revision,payload`,{headers,cache:'no-store',signal:AbortSignal.timeout(20000)});
  if(!r.ok)result.unavailable=`Read HTTP ${r.status}`;
  else{const rows=await r.json(),row=rows[0];result.revision=row?.revision;result.schedule=row?.payload?.schedule;result.articles=(row?.payload?.articles||[]).map(a=>({slug:a.slug,enTitle:a.en?.title,koTitle:a.ko?.title,status:a.status,publishAt:a.publishAt,services:a.services,engineers:a.engineers,enSections:a.en?.sections?.length,koSections:a.ko?.sections?.length}));}
 }catch{result.unavailable='Read failed; credentials omitted';}
}
fs.writeFileSync(out,JSON.stringify(result,null,2));
console.log(JSON.stringify({articles:result.articles.length,revision:result.revision,unavailable:result.unavailable}));
