import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
const out='seo-audit-reports/2026-12-22/evidence',rows=[];
for(const [file,server]of [['verify-approved-pricing.mjs',false],['verify-package-pricing.mjs',false],['verify-requests.mjs',false],['verify-publication-calendar.mjs',true],['verify-production-cms-protection.mjs',true],['verify-sitemap-publication.mjs',true]]){
 const r=spawnSync(process.execPath,[...(server?['--conditions=react-server']:[]),'scripts/'+file],{encoding:'utf8',timeout:120000});
 rows.push({file,exitCode:r.status,output:(r.stdout||'')+(r.stderr||''),error:r.error?.message});
}
fs.writeFileSync(`${out}/unit-checks.json`,JSON.stringify({checkedAt:new Date().toISOString(),rows},null,2));
console.log(JSON.stringify(rows));if(rows.some(r=>r.exitCode!==0))process.exitCode=1;
