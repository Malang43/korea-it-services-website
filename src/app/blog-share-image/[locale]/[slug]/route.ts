import {connection} from 'next/server';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {getArticles} from '@/lib/article-provider';
import socialSlugs from '@/content/blog-social-slugs.json';
export const runtime='nodejs';
export async function GET(_request:Request,{params}:{params:Promise<{locale:string;slug:string}>}){
 await connection();const {locale,slug}=await params;
 const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
 if(!['en','ko'].includes(locale)||!socialSlugs.includes(slug))return new Response(null,{status:404,headers});
 if(!(await getArticles()).some(a=>a.slug===slug))return new Response(null,{status:404,headers});
 const image=await readFile(join(process.cwd(),'content','blog-social',locale,slug+'.webp'));
 return new Response(new Uint8Array(image),{headers:{...headers,'Content-Type':'image/webp'}});
}
