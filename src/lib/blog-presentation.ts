import type {Article,ArticleTranslation} from './article-model';
import type {Locale} from '@/types/site';
/** Old editorial updatedAt values are not evidence of a public revision. */
export function articleModificationDate(article:Article):string|undefined {
 const modified=Date.parse(article.publicModifiedAt||''),published=Date.parse(article.publishAt);
 return Number.isFinite(modified)&&Number.isFinite(published)&&modified>published&&modified<=Date.now()?article.publicModifiedAt:undefined;
}
export const blogCategories:Record<string,string>={
 'Company & IT Services':'회사 및 IT 서비스','Smart Hands':'스마트 핸즈','Data Center & Server':'데이터센터·서버','Network Infrastructure':'네트워크 인프라','Desktop & Workplace':'데스크톱·워크플레이스','IT Asset Management':'IT 자산 관리','MSP Resources':'MSP 자료','Technical Guides':'기술 가이드',
 'IT Support':'IT 지원','Engineer Booking':'엔지니어 예약','Networking':'네트워크','Data Centers':'데이터센터','Desktop and EUC':'데스크톱·EUC','Procurement':'장비 조달','Fiber Optics':'광통신','IT Asset Lifecycle':'IT 자산 수명주기','MSP Partnerships':'MSP 파트너십'
};
export function categoryLabel(category:string,locale:Locale){return locale==='ko'?blogCategories[category]||category:category;}
export function readingMinutes(t:ArticleTranslation){
 const text=[t.description,...t.sections.flatMap(s=>[s.heading,...s.paragraphs])].join(' ').replace(/\[[^\]]*\]\([^)]*\)/g,m=>m.slice(1,m.indexOf(']'))).replace(/[#*|!-]/g,'');
 const korean=(text.match(/[가-힣]/g)||[]).length,latin=(text.replace(/[가-힣]/g,' ').match(/[\p{L}\p{N}]+/gu)||[]).length;
 return Math.max(1,Math.ceil(korean/500+latin/220));
}
export function articleDate(value:string,locale:Locale){return value?new Intl.DateTimeFormat(locale==='ko'?'ko-KR':'en-GB',{dateStyle:'long',timeZone:'Asia/Seoul'}).format(new Date(value)):(locale==='ko'?'게시 전 초안':'Unpublished draft');}
export function sectionId(index:number){return `section-${index+1}`;}
export function introductoryArticle(articles:Article[]){return articles.find(a=>a.en.primaryKeyword==='Onsite IT Desk South Korea')||articles[0];}
