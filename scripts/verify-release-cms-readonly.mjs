import fs from 'node:fs';import {parseEnv} from 'node:util';import assert from 'node:assert/strict';
const env=parseEnv(fs.readFileSync('.env.local','utf8')),key=env.SUPABASE_SECRET_KEY||env.SUPABASE_SERVICE_ROLE_KEY,publicKey=env.SUPABASE_PUBLISHABLE_KEY;
assert(key&&publicKey&&/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(env.SUPABASE_URL||''),'Private local configuration missing');
const results=[];
for(const [name,route,k,expected]of [['Server private store','/rest/v1/blog_store?id=eq.main&select=revision',key,[200]],['Server public projection','/rest/v1/rpc/read_public_blog_store',key,[200]],['Publishable key authentication','/auth/v1/health',publicKey,[200]],['Anonymous private-store access','/rest/v1/blog_store?id=eq.main&select=revision',publicKey,[401,403]],['Anonymous projection access','/rest/v1/rpc/read_public_blog_store',publicKey,[401,403]]]){
 const headers={apikey:k};if(!k.startsWith('sb_'))headers.Authorization=`Bearer ${k}`;
 const r=await fetch(env.SUPABASE_URL+route,{headers,cache:'no-store',signal:AbortSignal.timeout(15000)});assert(expected.includes(r.status),`${name}: HTTP ${r.status}`);const row={name,status:r.status};if(name==='Server public projection'){const body=await r.json();assert(Array.isArray(body));row.publicProjectionRecords=body.length;assert.equal(body.length,0,'Original drafts must remain private');}results.push(row);
}
fs.writeFileSync('verification/final-release/cms-readonly-security.json',JSON.stringify({scope:'GET requests only; schema/security permissions not changed',results},null,2));console.log('PASS five real read-only development CMS authentication/access checks; no writes or credentials logged.');
