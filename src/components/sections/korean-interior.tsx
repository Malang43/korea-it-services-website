import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/ui/reference-ui";
import { KoreanRelated,KoreanCTA } from "@/components/ui/korean-ui";
import { koreanPages,type KoreanSlug } from "@/content/korean";
import { koreanCases } from "@/content/korean-work";
import { KoreanFieldServices,KoreanVendors,KoreanITDesk,KoreanDecommissioning,KoreanGPU,KoreanAI } from "@/components/sections/korean-services";
import { KoreanAbout,KoreanContact,KoreanCapability,KoreanPrivacy } from "@/components/sections/korean-company";
import { KoreanWork,KoreanCase } from "@/components/sections/korean-work";
const related:Partial<Record<KoreanSlug,readonly (readonly [string,string])[]>>={
 "field-services":[["GPU 구축","gpu-data-center-deployment"],["장비 철거","decommissioning"],["사례: 서울 Catalyst 9300 스택","work/catalyst-9300-stack-seoul"],["코리아 IT 데스크","korea-it-desk"]],
 vendors:[["현장 기술지원","field-services"],["GPU 구축","gpu-data-center-deployment"],["수행 사례","work"]],
 "korea-it-desk":[["현장 기술지원","field-services"],["장비 철거","decommissioning"],["수행 사례","work"]],
 decommissioning:[["사례: 경기 서버 철거","work/server-decommission-gyeonggi"],["현장 기술지원","field-services"],["GPU 구축","gpu-data-center-deployment"]],
 "gpu-data-center-deployment":[["현장 기술지원","field-services"],["IT 벤더 협력","vendors"],["수행 사례","work"]],
 "ai-engineering":[["수행 사례","work"],["현장 기술지원","field-services"]],work:[["현장 기술지원","field-services"],["장비 철거","decommissioning"]],
};
const ctas:Partial<Record<KoreanSlug,string>>={"field-services":"이번 주 한국 현장 인력이 필요하신가요?",vendors:"한국 현장 엔지니어 협력사가 필요하신가요?","korea-it-desk":"서울 사무실에 IT 담당자가 없으신가요?",decommissioning:"한국에서 장비를 정리하시나요?","gpu-data-center-deployment":"한국에서 GPU 랙을 구축하시나요?","ai-engineering":"한국 고객사는 있는데 국내 엔지니어가 없으신가요?"};
export function KoreanInterior({slug}:{slug:Exclude<KoreanSlug,"">}){
 const content=koreanPages[slug],note=koreanCases.find(c=>c.slug===slug);let body;
 switch(slug){case "field-services":body=<KoreanFieldServices/>;break;case "vendors":body=<KoreanVendors/>;break;case "korea-it-desk":body=<KoreanITDesk/>;break;case "decommissioning":body=<KoreanDecommissioning/>;break;case "gpu-data-center-deployment":body=<KoreanGPU/>;break;case "ai-engineering":body=<KoreanAI/>;break;case "work":body=<KoreanWork/>;break;case "about":body=<KoreanAbout/>;break;case "contact":body=<KoreanContact/>;break;case "capability-statement":body=<KoreanCapability/>;break;case "privacy":body=<KoreanPrivacy/>;break;default:body=note?<KoreanCase note={note}/>:null;}
 const links=related[slug]||(note?[[note.gallery==="narrow"?"장비 철거":"현장 기술지원",note.gallery==="narrow"?"decommissioning":"field-services"],["수행 사례","work"],["IT 벤더 협력","vendors"]] as const:undefined);
 return <SiteShell locale="ko" currentSlug={slug}><div className={`english-interior korean-interior ref-page-${slug.replaceAll("/","-")}`}>
 {slug!=="capability-statement"&&<PageHero eyebrow={content.eyebrow} title={content.title} lead={slug==="about"?undefined:content.lead}/>}{body}{links&&<KoreanRelated links={links}/>} {!["contact","privacy","capability-statement"].includes(slug)&&<KoreanCTA title={ctas[slug]}/>}
 </div></SiteShell>;
}
