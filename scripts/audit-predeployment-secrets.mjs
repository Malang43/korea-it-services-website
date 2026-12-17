import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);require('@next/env').loadEnvConfig(process.cwd(),false,{info:()=>{},error:()=>{}});
const names=['SUPABASE_SERVICE_ROLE_KEY','SUPABASE_SECRET_KEY','BLOG_ADMIN_SECRET','RESEND_API_KEY','ZOHO_CLIENT_SECRET','ZOHO_REFRESH_TOKEN'];
const values=names.map(n=>process.env[n]).filter(v=>v&&v.length>=12),findings=[];
function walk(dir){if(!fs.existsSync(dir))return;for(const item of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,item.name);if(item.isDirectory())walk(file);else if(/\.(?:[cm]?js|tsx?|json|html|css|map|txt)$/.test(file)){const text=fs.readFileSync(file,'utf8');if(values.some(v=>text.includes(v)))findings.push(file);}}}
for(const dir of ['src','public','.next/static'])walk(dir);
fs.mkdirSync('verification/predeployment',{recursive:true});fs.writeFileSync('verification/predeployment/secret-scan.json',JSON.stringify({checkedAt:new Date().toISOString(),scope:'Exact local secret values compared in memory against source/public/browser bundles. Secret values and variable contents are never written.',configuredSecretsChecked:values.length,findings},null,2)+'\n');
console.log(`Secret scan: ${findings.length} exposed files. Credential values omitted.`);if(findings.length)process.exitCode=1;
