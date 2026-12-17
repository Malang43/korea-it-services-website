import { pageGraph } from "@/lib/structured-data";
import { brandIcons } from "@/lib/brand-icons";
import { indexingRobots } from "@/lib/indexing";
import { englishSeo } from "@/content/seo";
import type { Metadata } from "next";
import { englishContent, type EnglishSlug } from "@/content/english-pages";
import { siteConfig } from "@/lib/site-config";

export function englishDescription(slug: EnglishSlug) {
  if (slug in englishSeo) return englishSeo[slug as keyof typeof englishSeo].description;
  const content = englishContent[slug];
  if("lead" in content) return content.lead;
  return slug==="about" ? `Learn about ${siteConfig.name}’s technical service scope, company facts awaiting verification, credentials and planned direction in Korea.` : `Review ${siteConfig.name}’s field services, office IT, data-centre deployment and decommissioning capabilities. Approved company details and documents are pending.`;
}
export function englishMetadata(slug: EnglishSlug): Metadata {
  const override = slug in englishSeo ? englishSeo[slug as keyof typeof englishSeo] : undefined;
  const title = `${override && "title" in override ? override.title : englishContent[slug].title} | ${siteConfig.name}`;
  const description = englishDescription(slug);
  const path = `/${slug}/`;
  const image = { url:`/page-share-image/en--${slug.replaceAll("/","--")}/`,width:1200,height:630,alt:title };
  return { metadataBase:new URL(siteConfig.origin),title,description,icons:brandIcons(),robots:indexingRobots,
    alternates:{canonical:path,languages:{en:path,ko:`/ko${path}`,"x-default":path}},
    openGraph:{title,description,url:path,type:"website",siteName:siteConfig.name,locale:"en_US",alternateLocale:"ko_KR",images:[image]},
    twitter:{card:"summary_large_image",title,description,images:[image]},
  };
}
export function englishStructuredData(slug: EnglishSlug) {
 return pageGraph(slug, "en", englishContent[slug].title, englishDescription(slug));
}
