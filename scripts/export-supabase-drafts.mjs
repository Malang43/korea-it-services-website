import fs from 'node:fs';
const articles=JSON.parse(fs.readFileSync('content/articles.json','utf8'));
for(const a of articles){a.status='draft';delete a.approvedAt;delete a.approvedBy;delete a.approvalDigest;delete a.publicationState;}
const payload=JSON.stringify({articles,schedule:{timeZone:'Asia/Seoul',publicationTime:'09:00'}}).replaceAll("'","''");
fs.mkdirSync('verification/cms',{recursive:true});
fs.writeFileSync('verification/cms/supabase-drafts.sql',`-- OFFLINE EXPORT ONLY. Owner reviews; refuses to overwrite a nonempty/modified store.\nDO $import$ BEGIN\nUPDATE public.blog_store SET payload='${payload}'::jsonb, revision=1 WHERE id='main' AND revision=0 AND payload->'articles'='[]'::jsonb;\nIF NOT FOUND THEN RAISE EXCEPTION 'Refusing to replace existing editorial content'; END IF;\nEND $import$;\n`);
console.log('Prepared private verification/cms/supabase-drafts.sql; no connection, execution or approval.');
