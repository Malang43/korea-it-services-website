import type { Metadata } from 'next';
import { BlogManager } from '@/components/editorial/blog-manager';
import { publishedEngineers } from '@/lib/engineers';
import { pages } from '@/lib/routes';
import { adminEnabled } from '@/lib/editorial-auth';
import { connection } from 'next/server';
export const metadata:Metadata={title:'Private editorial manager',robots:{index:false,follow:false}};
export default async function Editor(){
  await connection();
  if(!adminEnabled())return <main style={{padding:32}}><h1>Editorial management is disabled</h1><p>Follow the owner setup guide to configure a provider and administrator key.</p></main>;
  return <BlogManager engineers={publishedEngineers.map(e=>({id:e.id,name:e.displayName}))} services={pages.filter(p=>p.slug.startsWith('services/')).map(s=>({id:s.slug.slice(9),name:s.title.en}))}/>;
}
