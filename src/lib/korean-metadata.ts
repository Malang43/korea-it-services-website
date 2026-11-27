import { pageGraph } from "@/lib/structured-data";
import { brandIcons } from "@/lib/brand-icons";
import { indexingRobots } from "@/lib/indexing";
import type { Metadata } from "next";
import { koreanPages,type KoreanSlug } from "@/content/korean";
import { siteConfig } from "@/lib/site-config";
export function koreanMetadata(slug:KoreanSlug):Metadata{
 const content=koreanPages[slug],title=`${content.title} | ${siteConfig.name}`,description=content.lead,path=slug?`/ko/${slug}/`:"/ko/",en=slug?`/${slug}/`:"/";
 const image={url:`/images/social/ko/${slug.replaceAll("/","--")||"home"}.png`,width:1200,height:630,alt:`${siteConfig.nameKo} · ${content.title}`};
 return {metadataBase:new URL(siteConfig.origin),title,description,icons:brandIcons(),robots:indexingRobots,alternates:{canonical:path,languages:{en,ko:path,"x-default":en}},openGraph:{title,description,url:path,type:"website",siteName:siteConfig.name,locale:"ko_KR",alternateLocale:"en_US",images:[image]},twitter:{card:"summary_large_image",title,description,images:[image]}};
}
export function koreanStructuredData(slug:KoreanSlug){
 return pageGraph(slug, "ko", koreanPages[slug].title, koreanPages[slug].lead);
}
