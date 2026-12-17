import { articleDigest, articleIssues, approvedArticle, scheduledInstant, type Article } from './article-model';
import {publicationSchedule} from './publication-calendar';
export interface EditorialSchedule { timeZone:string; publicationTime:string; weekdays?:number[] }
export interface EditorialPayload { articles:Article[]; schedule:EditorialSchedule }
export interface EditorialStore { revision:number; payload:EditorialPayload }
export const defaultSchedule:EditorialSchedule={...publicationSchedule,weekdays:[...publicationSchedule.weekdays]};
export function editorialStatus(a:Article,now=Date.now()) {
  return !approvedArticle(a)?'draft':a.publicationState==='approved'?'approved':Date.parse(a.publishAt)<=now?'published':'scheduled';
}
export function validateSchedule(s:EditorialSchedule) { scheduledInstant('2027-01-15',s.publicationTime,s.timeZone);if(s.weekdays!==undefined&&(!Array.isArray(s.weekdays)||!s.weekdays.length||s.weekdays.length>7||new Set(s.weekdays).size!==s.weekdays.length||s.weekdays.some(d=>!Number.isInteger(d)||d<0||d>6)))throw new Error('Select valid unique weekdays'); }
export function saveDraft(store:EditorialStore,value:Article,originalSlug?:string,now=new Date().toISOString()):EditorialPayload {
  const a:Article={...value,status:'draft',updatedAt:now};
  delete a.approvedAt;delete a.approvedBy;delete a.approvalDigest;
  delete a.publicationState;
  // Incomplete translations can be saved privately; full validation is required at approval.
  const issues=articleIssues(a).filter(issue=>!['en complete translation','ko complete translation','en SEO fields','ko SEO fields'].includes(issue));
  for(const locale of ['en','ko'] as const){
    const t=a[locale];
    const text=(v:unknown,max:number)=>typeof v==='string'&&v.length<=max;
    if(!t||!text(t.title,180)||!text(t.description,320)||!Array.isArray(t.sections)||t.sections.length>30||t.sections.some(s=>!s||!text(s.heading,180)||!Array.isArray(s.paragraphs)||s.paragraphs.length>100||s.paragraphs.some(p=>!text(p,20000)))||['seoTitle','metaDescription','primaryKeyword'].some(key=>t[key as keyof typeof t]!==undefined&&!text(t[key as keyof typeof t],320))||t.secondaryKeywords!==undefined&&(!Array.isArray(t.secondaryKeywords)||t.secondaryKeywords.length>15||t.secondaryKeywords.some(k=>!text(k,120))))issues.push(`${locale} draft structure`);
  }
  if(issues.length)throw new Error(`Invalid article: ${issues.join(', ')}`);
  if(originalSlug&&originalSlug!==a.slug)throw new Error('Published identities cannot be renamed; create a new draft');
  if(!originalSlug&&store.payload.articles.some(x=>x.slug===a.slug))throw new Error('Duplicate slug');
  if(originalSlug&&!store.payload.articles.some(x=>x.slug===originalSlug))throw new Error('Article no longer exists');
  return {...store.payload,articles:[...store.payload.articles.filter(x=>x.slug!==a.slug),a]};
}
export function approveQueue(store:EditorialStore,slugs:string[],firstDate:string,reviewer:string,schedule:EditorialSchedule,now=Date.now()):EditorialPayload {
  schedule={...schedule,weekdays:schedule.weekdays??[...defaultSchedule.weekdays!]};
  validateSchedule(schedule);
  scheduledInstant(firstDate,schedule.publicationTime,schedule.timeZone);
  if(!reviewer.trim()||reviewer.length>160||!slugs.length||new Set(slugs).size!==slugs.length)throw new Error('Select unique drafts and a reviewer');
  if(slugs.some(s=>!store.payload.articles.some(a=>a.slug===s)))throw new Error('Unknown article');
  const occupied=new Set(store.payload.articles.filter(a=>approvedArticle(a)&&a.publicationState!=='approved'&&!slugs.includes(a.slug)).map(a=>new Intl.DateTimeFormat('en-CA',{timeZone:schedule.timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(a.publishAt))));
  const replacements=new Map<string,Article>();
  const cursor=new Date(`${firstDate}T12:00:00Z`);
  slugs.forEach((slug)=>{
    while(schedule.weekdays&&!schedule.weekdays.includes(cursor.getUTCDay()))cursor.setUTCDate(cursor.getUTCDate()+1);
    const date=new Date(cursor);cursor.setUTCDate(cursor.getUTCDate()+1);
    if(!Number.isFinite(date.getTime()))throw new Error('Invalid start date');
    const day=date.toISOString().slice(0,10),publishAt=scheduledInstant(day,schedule.publicationTime,schedule.timeZone);
    if(Date.parse(publishAt)<=now)throw new Error('Schedule must be in the future');
    if(occupied.has(day))throw new Error(`Another approved article occupies ${day}`);
    const a={...store.payload.articles.find(a=>a.slug===slug)!,status:'approved' as const,publicationState:'scheduled' as const,publishAt,updatedAt:new Date(now).toISOString(),approvedAt:new Date(now).toISOString(),approvedBy:reviewer.trim()};
    if(articleIssues(a).length)throw new Error(`Incomplete article: ${slug}`);
    a.approvalDigest=articleDigest(a);replacements.set(slug,a);
  });
  return {schedule,articles:store.payload.articles.map(a=>replacements.get(a.slug)||a)};
}
export function importDrafts(store:EditorialStore,values:unknown,now=new Date().toISOString()):EditorialPayload{
  if(!Array.isArray(values)||!values.length||values.length>30)throw new Error('Import one to thirty article objects');
  let payload=store.payload;
  for(const value of values){
    if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Invalid imported article');
    // Always create new private drafts. Duplicates reject the entire import, never overwrite.
    payload=saveDraft({revision:store.revision,payload},value as Article,undefined,now);
  }
  return payload;
}
export function replaceDrafts(store:EditorialStore,values:unknown,now=new Date().toISOString()):EditorialPayload{
 if(!Array.isArray(values)||!values.length||values.length>30)throw new Error('Supply one to thirty reviewed drafts');
 const slugs=values.map(v=>v?.slug);if(new Set(slugs).size!==slugs.length)throw new Error('Duplicate revision identity');
 let payload=store.payload;
 for(const value of values){const current=store.payload.articles.find(a=>a.slug===value?.slug);if(!current||current.status!=='draft'||value?.status!=='draft'||value?.publishAt||value?.approvedAt||value?.approvedBy||value?.approvalDigest)throw new Error('Only matching private unscheduled draft revisions are allowed');payload=saveDraft({revision:store.revision,payload},value,current.slug,now);}
 const changed=new Set(slugs);return {...payload,articles:[...values.map(v=>payload.articles.find(a=>a.slug===v.slug)!),...payload.articles.filter(a=>!changed.has(a.slug))]};
}
