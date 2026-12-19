import { articleDigest, articleIssues, approvedArticle, scheduledInstant, type Article } from './article-model';
import {explicitInstant,publicationDatesAfter,publicationSchedule} from './publication-calendar';
import launchSequence from '@/content/blog-launch-sequence.json';
export interface LaunchReview { englishReviewer:string; koreanReviewer:string; technicalReviewer:string; reviewedAt:string }
export interface PublicationLaunch { releaseAt:string; activationNotBefore:string; firstPublishAt:string; activatedAt:string; approvedBy:string; slugs:string[]; review:LaunchReview }
export interface EditorialSchedule { timeZone:string; publicationTime:string; weekdays?:number[]; strategy?:string; initialDays?:number; launch?:PublicationLaunch }
interface PublicationSnapshot { status:Article['status']; publicationState?:Article['publicationState']; publishAt:string; approvedAt?:string; approvedBy?:string; approvalDigest?:string; published:boolean }
export interface EditorialHistory { at:string; actor:string; action:string; revision:number; articles:{slug:string; before?:PublicationSnapshot; after?:PublicationSnapshot}[] }
export interface EditorialPayload { articles:Article[]; schedule:EditorialSchedule; history?:EditorialHistory[] }
export interface EditorialStore { revision:number; payload:EditorialPayload }
export const defaultSchedule:EditorialSchedule={...publicationSchedule,weekdays:[...publicationSchedule.weekdays]};
export function editorialStatus(a:Article,now=Date.now()) {
  return !approvedArticle(a)?'draft':a.publicationState==='approved'?'approved':Date.parse(a.publishAt)<=now?'published':'scheduled';
}
export function validateSchedule(s:EditorialSchedule) {
 if(!s||s.timeZone!=='Asia/Seoul'||s.publicationTime!=='09:00'||s.weekdays!==undefined&&JSON.stringify(s.weekdays)!=='[2,5]'||s.strategy!==undefined&&s.strategy!==publicationSchedule.strategy||s.initialDays!==undefined&&s.initialDays!==30)throw new Error('Use daily launch then Tuesday/Friday at 09:00 Asia/Seoul');
}
function snapshot(a:Article|undefined,now:number):PublicationSnapshot|undefined{return a?{status:a.status,publicationState:a.publicationState,publishAt:a.publishAt,approvedAt:a.approvedAt,approvedBy:a.approvedBy,approvalDigest:a.approvalDigest,published:!!approvedArticle(a)&&a.publicationState!=='approved'&&Date.parse(a.publishAt)<=now}:undefined;}
export function recordEditorialChange(store:EditorialStore,next:EditorialPayload,action:string,actor:string,now=Date.now()):EditorialPayload{
 const changed=next.articles.filter(a=>JSON.stringify(a)!==JSON.stringify(store.payload.articles.find(b=>b.slug===a.slug)));
 const history=store.payload.history||[];if(history.length>=10000)throw new Error('Archive editorial history before further mutations');
 return {...next,history:[...history,{at:new Date(now).toISOString(),actor,action,revision:store.revision+1,articles:changed.map(a=>({slug:a.slug,before:snapshot(store.payload.articles.find(b=>b.slug===a.slug),now),after:snapshot(a,now)}))}]};
}
function previouslyPublished(store:EditorialStore,slug:string,now:number){return snapshot(store.payload.articles.find(a=>a.slug===slug),now)?.published||store.payload.history?.some(h=>h.articles.some(a=>a.slug===slug&&(a.before?.published||a.after?.published)));}
export function activateLaunchQueue(store:EditorialStore,slugs:string[],releaseAt:string,activationNotBefore:string,reviewer:string,review:LaunchReview,now=Date.now()):EditorialPayload{
 if(JSON.stringify(slugs)!==JSON.stringify(launchSequence))throw new Error('Select exactly the agreed thirty topics in their approved editorial sequence');
 if(new Set(store.payload.articles.map(a=>a.slug)).size!==store.payload.articles.length)throw new Error('Duplicate CMS article identity');
 const dates=publicationDatesAfter(releaseAt,30,activationNotBefore),existing=store.payload.schedule.launch;
 if(existing){
  if(existing.releaseAt===releaseAt&&existing.activationNotBefore===activationNotBefore&&JSON.stringify(existing.slugs)===JSON.stringify(slugs)&&slugs.every((slug,i)=>{const a=store.payload.articles.find(a=>a.slug===slug);return a&&approvedArticle(a)&&a.publicationState==='scheduled'&&a.publishAt===dates[i];}))return store.payload;
  throw new Error('A launch already exists; preserve its calendar and publication history');
 }
 if(explicitInstant(releaseAt)>now||Date.parse(dates[0])<=now)throw new Error('Release must be complete and the first slot must still be in the future; regenerate the calendar');
 if(!reviewer?.trim()||reviewer.length>160||!review||[review.englishReviewer,review.koreanReviewer,review.technicalReviewer].some(v=>typeof v!=='string'||!v.trim()||v.length>160)||explicitInstant(review.reviewedAt)>now)throw new Error('Record completed English, Korean and technical reviews before activation');
 const selected=new Set(slugs),occupied=new Set(store.payload.articles.filter(a=>!selected.has(a.slug)&&approvedArticle(a)&&a.publicationState!=='approved').map(a=>Date.parse(a.publishAt)));
 const replacements=new Map(slugs.map((slug,i)=>{
  const current=store.payload.articles.find(a=>a.slug===slug);if(!current)throw new Error('Unknown launch article');
  if(previouslyPublished(store,slug,now)||current.publicationState!=='approved'&&approvedArticle(current))throw new Error('Do not overwrite published or already scheduled articles');
  if(occupied.has(Date.parse(dates[i])))throw new Error('An existing article occupies a launch slot');
  const a={...current,status:'approved' as const,publicationState:'scheduled' as const,publishAt:dates[i],updatedAt:new Date(now).toISOString(),approvedAt:new Date(now).toISOString(),approvedBy:reviewer.trim()};
  if(articleIssues(a).length)throw new Error(`Incomplete article: ${slug}`);a.approvalDigest=articleDigest(a);return [slug,a] as const;
 }));
 return {...store.payload,schedule:{...defaultSchedule,launch:{releaseAt,activationNotBefore,firstPublishAt:dates[0],activatedAt:new Date(now).toISOString(),approvedBy:reviewer.trim(),slugs:[...slugs],review:{...review}}},articles:store.payload.articles.map(a=>replacements.get(a.slug)||a)};
}
export function saveDraft(store:EditorialStore,value:Article,originalSlug?:string,now=new Date().toISOString()):EditorialPayload {
  const a:Article={...value,status:'draft',updatedAt:now};
  const previous=store.payload.articles.find(article=>article.slug===(originalSlug||value.slug));
  // Never accept a client-written public revision date or manufacture one for scheduling.
  delete a.publicModifiedAt;
  if(previous?.publicModifiedAt)a.publicModifiedAt=previous.publicModifiedAt;
  const substantive=(article:Article)=>JSON.stringify([article.en,article.ko,article.image,article.author,article.sources,article.category,article.services,article.engineers]);
  if(previous&&previouslyPublished(store,previous.slug,Date.parse(now))&&substantive(previous)!==substantive(a))a.publicModifiedAt=now;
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
  if(slugs.some(slug=>previouslyPublished(store,slug,now)||store.payload.articles.some(a=>a.slug===slug&&a.publicationState!=='approved'&&approvedArticle(a))))throw new Error('Do not reschedule published or already scheduled articles');
  if(store.payload.schedule.launch){
    const end=Date.parse(store.payload.schedule.launch.firstPublishAt)+30*86_400_000;
    if(Date.parse(scheduledInstant(firstDate,schedule.publicationTime,schedule.timeZone))<end)throw new Error('Additional articles start after the thirty-day daily launch');
  }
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
  return {...store.payload,schedule:{...schedule,...(store.payload.schedule.launch?{launch:store.payload.schedule.launch}:{})},articles:store.payload.articles.map(a=>replacements.get(a.slug)||a)};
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
