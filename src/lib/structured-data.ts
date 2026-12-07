import { siteConfig, organizationData } from "@/lib/site-config";
import type { Locale } from "@/types/site";
import { getPage } from "@/lib/routes";
import { fieldGuides } from "@/content/field-guides";

export function websiteData() {
  const root = `${siteConfig.origin}/`;
  return {
    "@type": "WebSite",
    "@id": `${root}#website`,
    url: root,
    name: siteConfig.name,
    inLanguage: ["en", "ko"],
    publisher: { "@id": `${root}#organization` },
  };
}
export function pageGraph(
  slug: string,
  locale: Locale,
  name: string,
  description: string,
) {
  const root = `${siteConfig.origin}/`,
    home = locale === "ko" ? `${root}ko/` : root;
  const url = `${home}${slug ? `${slug}/` : ""}`;
  const service = slug.startsWith("services/");
  const parentSlug = slug.includes("/") ? slug.split("/")[0] : "";
  const parent = parentSlug ? getPage(parentSlug) : undefined;
  const article = slug.startsWith("insights/");
  const newGuide = fieldGuides.some(
    (guide) => slug === `insights/${guide.slug}`,
  );
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationData(),
      websiteData(),
      {
        "@type":
          slug === "about"
            ? "AboutPage"
            : ["contact", "get-quotation"].includes(slug)
              ? "ContactPage"
              : ["services", "industries", "projects", "insights"].includes(
                    slug,
                  )
                ? "CollectionPage"
                : "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: locale,
        isPartOf: { "@id": `${root}#website` },
        about: { "@id": `${root}#organization` },
        breadcrumb: { "@id": `${url}#breadcrumbs` },
        ...(service ? { mainEntity: { "@id": `${url}#service` } } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: locale === "ko" ? "홈" : "Home",
            item: home,
          },
          ...(parent
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: parent.title[locale],
                  item: `${home}${parentSlug}/`,
                },
              ]
            : []),
          ...(slug
            ? [
                {
                  "@type": "ListItem",
                  position: parent ? 3 : 2,
                  name,
                  item: url,
                },
              ]
            : []),
        ],
      },
      ...(article
        ? [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              headline: name,
              ...(newGuide
                ? { datePublished: "2026-12-07", dateModified: "2026-12-07" }
                : {}),
              description,
              inLanguage: locale,
              url,
              author: { "@id": `${root}#organization` },
              publisher: { "@id": `${root}#organization` },
              mainEntityOfPage: { "@id": `${url}#webpage` },
            },
          ]
        : []),
      ...(service
        ? [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name,
              description,
              url,
              areaServed: { "@type": "Country", name: "South Korea" },
              provider: { "@id": `${root}#organization` },
              mainEntityOfPage: { "@id": `${url}#webpage` },
            },
          ]
        : []),
    ],
  };
}
