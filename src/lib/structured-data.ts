import { siteConfig, organizationData } from "@/lib/site-config";
import type { Locale } from "@/types/site";

export function websiteData() {
  const root = `${siteConfig.origin}/`;
  return { "@type": "WebSite", "@id": `${root}#website`, url: root, name: siteConfig.name,
    inLanguage: ["en", "ko"], publisher: { "@id": `${root}#organization` } };
}
export function pageGraph(slug: string, locale: Locale, name: string, description: string) {
  const root = `${siteConfig.origin}/`, home = locale === "ko" ? `${root}ko/` : root;
  const url = `${home}${slug ? `${slug}/` : ""}`;
  const service = ["field-services", "korea-it-desk", "decommissioning", "gpu-data-center-deployment", "ai-engineering"].includes(slug);
  return { "@context": "https://schema.org", "@graph": [organizationData(), websiteData(),
    { "@type": slug === "about" ? "AboutPage" : slug === "contact" ? "ContactPage" : "WebPage", "@id": `${url}#webpage`, url, name, description, inLanguage: locale,
      isPartOf: { "@id": `${root}#website` }, about: { "@id": `${root}#organization` }, breadcrumb: { "@id": `${url}#breadcrumbs` },
      ...(service ? { mainEntity: { "@id": `${url}#service` } } : {}) },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`, itemListElement: [
      { "@type": "ListItem", position: 1, name: locale === "ko" ? "홈" : "Home", item: home },
      ...(slug.startsWith("work/") ? [{ "@type": "ListItem", position: 2, name: locale === "ko" ? "수행 사례" : "Work", item: `${home}work/` }] : []),
      ...(slug ? [{ "@type": "ListItem", position: slug.startsWith("work/") ? 3 : 2, name, item: url }] : []) ] },
    ...(service ? [{ "@type": "Service", "@id": `${url}#service`, name, description, url,
      provider: { "@id": `${root}#organization` }, mainEntityOfPage: { "@id": `${url}#webpage` } }] : []) ] };
}
