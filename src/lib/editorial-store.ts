import 'server-only';
import { readFile,writeFile,rename,mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import {assertProtectedCmsWriteAllowed} from './cms-target-protection';
import { defaultSchedule, type EditorialStore, type EditorialPayload } from './editorial-workflow';
let lock:Promise<unknown>=Promise.resolve();
export function supabaseConfig(){
  const url=process.env.SUPABASE_URL||'',key=process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url)||!key)throw new Error('Supabase configuration is incomplete');
  // Modern secret keys are gateway API keys, not JWT bearer tokens.
  const headers:Record<string,string>={apikey:key,'Content-Type':'application/json'};
  if(!key.startsWith('sb_secret_'))headers.Authorization=`Bearer ${key}`;
  return {url,headers};
}
function localOnly(){if(process.env.NETLIFY==='true'||process.env.VERCEL)throw new Error('Mock content provider is local-only');}
export async function readEditorialStore():Promise<EditorialStore>{
  if(process.env.CMS_PROVIDER==='mock'){
    localOnly();
    try{return JSON.parse(await readFile(join(process.cwd(),'verification','cms-local-store.json'),'utf8'));}
    catch(error){if((error as NodeJS.ErrnoException).code!=='ENOENT')throw error;return {revision:0,payload:{schedule:defaultSchedule,articles:JSON.parse(await readFile(join(process.cwd(),'content','articles.json'),'utf8'))}};}
  }
  if(process.env.CMS_PROVIDER!=='supabase')throw new Error('Management requires mock or supabase provider');
  const {url,headers}=supabaseConfig();
  const r=await fetch(`${url}/rest/v1/blog_store?id=eq.main&select=revision,payload`,{headers,cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(!r.ok)throw new Error('CMS management read failed');
  const rows=await r.json();if(rows.length!==1)throw new Error('Initialize blog_store using the supplied SQL');return rows[0];
}
export async function writeEditorialStore(revision:number,payload:EditorialPayload):Promise<void>{
  if(JSON.stringify(payload).length>4_000_000||payload.articles.length>1000)throw new Error('Collection limit reached; archive or migrate before expanding');
  if(process.env.CMS_PROVIDER==='mock'){
    localOnly();
    const work=lock.then(async()=>{
      const current=await readEditorialStore();if(current.revision!==revision)throw new Error('Conflict: reload before saving');
      const dir=join(process.cwd(),'verification');await mkdir(dir,{recursive:true});
      const target=join(dir,'cms-local-store.json'),temp=join(dir,`cms-${randomUUID()}.tmp`);
      await writeFile(temp,JSON.stringify({revision:revision+1,payload},null,2),'utf8');await rename(temp,target);
    });lock=work.catch(()=>{});await work;return;
  }
  if(process.env.CMS_PROVIDER!=='supabase')throw new Error('Unsupported management provider');
  assertProtectedCmsWriteAllowed({url:process.env.SUPABASE_URL,environment:process.env.CMS_ENVIRONMENT,productionBuild:process.env.CMS_PRODUCTION_BUILD});
  const {url,headers}=supabaseConfig();
  const r=await fetch(`${url}/rest/v1/rpc/save_blog_store`,{method:'POST',headers,body:JSON.stringify({expected_revision:revision,next_payload:payload}),cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(r.status===409)throw new Error('Conflict: reload before saving');
  if(!r.ok)throw new Error('CMS write failed');
}
