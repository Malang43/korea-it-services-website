import fs from 'node:fs';
const targets=JSON.parse(fs.readFileSync(new URL('../cms/protected-targets.json',import.meta.url),'utf8'));
export function assertDevelopmentMutationAllowed(env){
 let hostname;try{hostname=new URL(env.SUPABASE_URL||'').hostname;}catch{throw new Error('Missing development target; no network request attempted');}
 if(targets.projects.some(project=>project.hostname===hostname))throw new Error('Blocked: this project is designated for production. Mutation tests/imports are prohibited; use mocks or an isolated development project. No network request attempted.');
 if(env.CMS_ENVIRONMENT!=='development'||env.CMS_TEST_PROJECT_REF!==hostname.split('.')[0])throw new Error('Unconfirmed isolated development target; no network request attempted');
}
