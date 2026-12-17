import fs from 'node:fs';import assert from 'node:assert/strict';import {parseEnv} from 'node:util';
import {assertDevelopmentMutationAllowed} from './cms-target-guard.mjs';
import {loadTypeScript as load} from './test-loader.mjs';
const targets=JSON.parse(fs.readFileSync('cms/protected-targets.json','utf8')),hostname=targets.projects[0].hostname,local=parseEnv(fs.readFileSync('.env.local','utf8'));
const {assertProtectedCmsWriteAllowed}=load('src/lib/cms-target-protection.ts'),{writeEditorialStore}=load('src/lib/editorial-store.ts');
for(const environment of ['development','production',undefined])assert.throws(()=>assertDevelopmentMutationAllowed({...local,CMS_ENVIRONMENT:environment}),/designated for production/);
for(const input of [{},{environment:'development',productionBuild:'true'},{environment:'production',productionBuild:'false'}])assert.throws(()=>assertProtectedCmsWriteAllowed({url:`https://${hostname}`,...input}),/local\/development writes are disabled/);
assert.doesNotThrow(()=>assertProtectedCmsWriteAllowed({url:`https://${hostname}`,environment:'production',productionBuild:'true'}));
let requests=0;const original=globalThis.fetch;globalThis.fetch=async()=>{requests++;throw new Error('Network must not run');};
try{
 process.env.CMS_PROVIDER='supabase';process.env.SUPABASE_URL=`https://${hostname}`;process.env.CMS_ENVIRONMENT='development';
 await assert.rejects(writeEditorialStore(0,{articles:[],schedule:{timeZone:'Asia/Seoul',publicationTime:'09:00'}}),/local\/development writes are disabled/);
 for(const file of ['verify-live-cms.mjs','verify-cms-browser.mjs','import-monthly-blog.mjs'])await assert.rejects(import(`./${file}?production-guard-check`),/designated for production/);
 assert.equal(requests,0);
}finally{globalThis.fetch=original;}
fs.mkdirSync('verification/final-release',{recursive:true});fs.writeFileSync('verification/final-release/production-target-protection.json',JSON.stringify({status:'passed',scriptEntrypointsBlocked:3,networkRequests:requests,environmentRelabelingCannotEnableMutationHarness:true,localWriterBlocked:true,acceptedProductionBuildAllowed:true},null,2));
console.log('PASS production-target protection: three mutation entrypoints and local writes blocked before network; production capability checked without a real write.');
