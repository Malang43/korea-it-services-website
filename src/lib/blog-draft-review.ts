import 'server-only';
import {cookies,headers} from 'next/headers';
import {notFound,redirect} from 'next/navigation';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {editorialCookie,validAdminSession} from './editorial-auth';
import {articleIssues,type Article} from './article-model';
export async function draftReviewArticles():Promise<Article[]>{
 const host=(await headers()).get('host')?.split(':')[0];
 if(process.env.BLOG_DRAFT_REVIEW_ENABLED!=='true'||process.env.NETLIFY==='true'||process.env.VERCEL||!['127.0.0.1','localhost'].includes(host||''))notFound();
 if(!validAdminSession((await cookies()).get(editorialCookie)?.value||''))redirect('/admin/blog/');
 const articles:Article[]=JSON.parse(await readFile(join(process.cwd(),'content','articles.json'),'utf8'));
 if(articles.some(a=>articleIssues(a).length||a.status!=='draft'))throw new Error('Prepared draft review validation failed');
 return articles;
}
