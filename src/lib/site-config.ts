import "server-only";
import { buildBusinessConfig } from "@/lib/business-config";
import type { Locale } from "@/types/site";
import { companyProfileUrls } from "@/lib/external-authority";
import { approvedAssets } from '@/content/approved-assets';
export const siteConfig = buildBusinessConfig(process.env);
export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}
export function companyText(text: string, locale: Locale = "en") {
  return text
    .replaceAll("Kuro Tech", siteConfig.name)
    .replaceAll("KURO TECH", siteConfig.name.toUpperCase())
    .replaceAll(
      "\uCFE0\uB85C\uD14C\uD06C",
      locale === "ko" ? siteConfig.nameKo : siteConfig.name,
    );
}
export function organizationData() {
  return {
    "@type": "Organization",
    "@id": `${siteConfig.origin}/#organization`,
    name: siteConfig.name,
    alternateName: [siteConfig.nameKo, siteConfig.legalName, siteConfig.legalNameKo].filter(Boolean),
    url: `${siteConfig.origin}/`,
    ...(siteConfig.email
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            email: siteConfig.email,
            contactType: "customer support",
            availableLanguage: ["English", "Korean"],
          },
        }
      : {}),
    ...(siteConfig.legalName ? { legalName: siteConfig.legalName } : {}),
    ...(siteConfig.registration ? { identifier: siteConfig.registration } : {}),
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
    ...(siteConfig.address.en ? { address: siteConfig.address.en } : {}),
    logo: {'@type':'ImageObject',url:new URL(approvedAssets.logo,siteConfig.origin).href,contentUrl:new URL(approvedAssets.logo,siteConfig.origin).href,width:512,height:512,caption:siteConfig.name},
    sameAs: [siteConfig.linkedinUrl, siteConfig.facebookUrl, ...companyProfileUrls()].filter(Boolean),
    description: siteConfig.descriptions.en,
  };
}
