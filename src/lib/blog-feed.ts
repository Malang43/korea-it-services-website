import 'server-only';
import {getArticles} from './article-provider';
import {siteConfig} from './site-config';
import {localizedPath} from './routes';
import type {Locale} from '@/types/site';
const xml=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]!));
export async function blogFeed(locale:Locale){
 const articles=await getArticles(),origin=siteConfig.origin,feed=new URL(localizedPath(locale,'blog/feed.xml').replace(/\/$/, ''),origin).href;
 const body='<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>'+xml(locale==='ko'?'Onsite IT Desk 인사이트':'Onsite IT Desk Insights')+'</title><link>'+origin+localizedPath(locale,'blog')+'</link><description>'+xml(locale==='ko'?'한국 현장 IT 실무 자료':'Practical onsite IT resources for South Korea')+'</description><language>'+locale+'</language><atom:link href="'+xml(feed)+'" rel="self" type="application/rss+xml"/>'+articles.map(a=>{const url=new URL(localizedPath(locale,'blog/'+a.slug),origin).href;return '<item><title>'+xml(a[locale].title)+'</title><link>'+xml(url)+'</link><guid isPermaLink="true">'+xml(url)+'</guid><description>'+xml(a[locale].description)+'</description><category>'+xml(a.category)+'</category><pubDate>'+new Date(a.publishAt).toUTCString()+'</pubDate></item>';}).join('')+'</channel></rss>';
 return new Response(body,{headers:{'Content-Type':'application/rss+xml; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
}
