import { revalidateTag } from 'next/cache';
import { sessionFrom,sameOrigin,smallJson } from '@/lib/editorial-auth';
import { readEditorialStore,writeEditorialStore } from '@/lib/editorial-store';
import { activateLaunchQueue,recordEditorialChange,approveQueue,saveDraft,importDrafts,replaceDrafts,validateSchedule,type EditorialSchedule,type LaunchReview } from '@/lib/editorial-workflow';
import {publicationDatesAfter,publicationSchedule} from '@/lib/publication-calendar';
import {articleDigest,articleIssues,type Article} from '@/lib/article-model';
import { publishedEngineers } from '@/lib/engineers';
import { getPage } from '@/lib/routes';
import { access } from 'node:fs/promises';
import { join } from 'node:path';
export const runtime='nodejs';
const headers={'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'};
async function validateReferences(a:Article){
  if(a.services.some(s=>!getPage(`services/${s}`))||a.engineers.some(id=>!publishedEngineers.some(e=>e.id===id)))throw new Error('Select approved services and profiles');
  await access(join(process.cwd(),'public',a.image));
}
export async function GET(request:Request){
  if(!sessionFrom(request))return Response.json({error:'Sign in required'},{status:401,headers});
  try{return Response.json(await readEditorialStore(),{headers});}catch{return Response.json({error:'CMS unavailable; check owner configuration'},{status:503,headers});}
}
export async function POST(request:Request){
  if(!sessionFrom(request)||!sameOrigin(request))return Response.json({error:'Unauthorized'},{status:403,headers});
  try{
    const body=await smallJson(request,2_000_000),store=await readEditorialStore();
    if(body.revision!==store.revision)return Response.json({error:'Conflict: reload before saving'},{status:409,headers});
    let payload=store.payload;
    if(body.action==='save'){
      payload=saveDraft(store,body.article as Article,typeof body.originalSlug==='string'?body.originalSlug:undefined);
      const a=payload.articles.find(a=>a.slug===(body.article as Article).slug)!;
      await validateReferences(a);
    }else if(body.action==='import'){
      payload=importDrafts(store,body.articles);
      const existing=new Set(store.payload.articles.map(a=>a.slug));
      await Promise.all(payload.articles.filter(a=>!existing.has(a.slug)).map(validateReferences));
    }else if(body.action==='replaceDrafts'){
      payload=replaceDrafts(store,body.articles);
      await Promise.all(payload.articles.filter(a=>(body.articles as Article[]).some(v=>v.slug===a.slug)).map(validateReferences));
    }else if(body.action==='approveOnly'){
      if(!Array.isArray(body.slugs)||!body.slugs.length||body.slugs.some(s=>typeof s!=='string'||!store.payload.articles.some(a=>a.slug===s)))throw new Error('Unknown articles');
      payload={...payload,articles:payload.articles.map(a=>{
        if(!(body.slugs as string[]).includes(a.slug))return a;
        const approved={...a,status:'approved' as const,publicationState:'approved' as const,updatedAt:new Date().toISOString(),approvedAt:new Date().toISOString(),approvedBy:process.env.BLOG_ADMIN_NAME||'Website administrator'};
        if(articleIssues(approved).length)throw new Error('Incomplete article');approved.approvalDigest=articleDigest(approved);return approved;
      })};
    }else if(body.action==='activateLaunch'){
      if(!Array.isArray(body.slugs)||body.slugs.some(s=>typeof s!=='string')||typeof body.releaseAt!=='string'||typeof body.activationNotBefore!=='string')throw new Error('Supply confirmed release and approved activation instants');
      if(body.firstPublishAt!==publicationDatesAfter(body.releaseAt,30,body.activationNotBefore)[0])throw new Error('Review the recalculated calendar before activation');
      payload=activateLaunchQueue(store,body.slugs as string[],body.releaseAt,body.activationNotBefore,process.env.BLOG_ADMIN_NAME||'Website administrator',body.review as LaunchReview);
      if(payload===store.payload)return Response.json(store,{headers});
      await Promise.all(payload.articles.filter(a=>(body.slugs as string[]).includes(a.slug)).map(validateReferences));
    }else if(body.action==='approve'){
      if(!store.payload.schedule.launch)throw new Error('Activate the reviewed thirty-day launch first');
      if(!Array.isArray(body.slugs)||body.slugs.some(s=>typeof s!=='string')||typeof body.firstDate!=='string')throw new Error('Invalid schedule');
      const schedule=(body.schedule||store.payload.schedule) as EditorialSchedule;
      payload=approveQueue(store,body.slugs,body.firstDate,process.env.BLOG_ADMIN_NAME||'Website administrator',schedule);
    }else if(body.action==='schedule'){
      const schedule=body.schedule as EditorialSchedule;validateSchedule(schedule);payload={...payload,schedule:{...publicationSchedule,...(store.payload.schedule.launch?{launch:store.payload.schedule.launch}:{})}};
    }else throw new Error('Unknown action');
    payload=recordEditorialChange(store,payload,String(body.action),process.env.BLOG_ADMIN_NAME||'Website administrator');
    await writeEditorialStore(store.revision,payload);
    // Blocking expiration also withdraws edited/returned-to-draft articles on the next public request.
    revalidateTag('articles',{expire:0});
    return Response.json({revision:store.revision+1,payload},{headers});
  }catch(error){const message=error instanceof Error?error.message:'Invalid request';return Response.json({error:message.startsWith('Conflict')?message:'Save failed. Check article fields, schedule, approved references and CMS configuration.'},{status:message.startsWith('Conflict')?409:400,headers});}
}
