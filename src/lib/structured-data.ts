import { siteConfig, organizationData } from "@/lib/site-config";
import type { Locale } from "@/types/site";
import { getPage } from "@/lib/routes";
import { fieldGuides } from "@/content/field-guides";
import { publishedEngineers } from "@/lib/engineers";
import { engineerPresentation } from './engineer-presentation';
import { engineerProfileDates } from './profile-dates';
import { engineerProjectScope } from '@/content/engineer-project-scope';
import {pagePhotographs,photographSrc,serviceGalleryIds} from '@/content/infrastructure-photographs';
import { searchMetadata } from '@/content/search';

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
  // Keep the graph consistent with the reviewed title and description sent to
  // search engines, including overrides for the home and service pages.
  const page = getPage(slug);
  if (page) ({ title: name, description } = searchMetadata(page, locale));
  const root = `${siteConfig.origin}/`,
    home = locale === "ko" ? `${root}ko/` : root;
  const url = `${home}${slug ? `${slug}/` : ""}`;
  const service = slug.startsWith("services/");
  const parentSlug = slug.includes("/") ? slug.split("/")[0] : "";
  const parent = parentSlug ? getPage(parentSlug) : undefined;
  const article = slug.startsWith("insights/");
  const photographs=pagePhotographs(slug);
  const engineer = slug.startsWith("engineers/")
    ? publishedEngineers.find(e => slug === `engineers/${e.id}`)
    : undefined;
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
          engineer ? "ProfilePage" : slug === "about"
            ? "AboutPage"
            : ["contact", "get-quotation"].includes(slug)
              ? "ContactPage"
              : ["services", "industries", "projects", "insights", "engineers"].includes(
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
        ...(photographs.length?{image:photographs.map(photo=>({'@id':`${new URL(photographSrc(photo),root).href}#image`}))}:{}),
        ...(service ? { mainEntity: { "@id": `${url}#service` } } : {}),
        ...(engineer ? {
          mainEntity: { "@id": `${root}engineers/${engineer.id}/#person` },
          about: { "@id": `${root}engineers/${engineer.id}/#person` },
          publisher: { "@id": `${root}#organization` },
          ...engineerProfileDates(engineer.id),
          relatedLink: (engineerProjectScope[engineer.id]?.services || []).map(service=>`${home}services/${service}/`),
        } : {}),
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
      ...photographs.map(photo=>({
        '@type':'ImageObject',
        '@id':`${new URL(photographSrc(photo),root).href}#image`,
        contentUrl:new URL(photographSrc(photo),root).href,
          name:photo.title[locale],description:photo.alt[locale],
          ...(slug===''?{caption:photo.title[locale]}:serviceGalleryIds[slug.replace(/^services\//,'')]?.includes(photo.id)?{caption:photo.caption[locale]}:{}),
        width:photo.width,height:photo.height,encodingFormat:'image/webp',inLanguage:locale,
        creditText:'Onsite IT Desk',
      })),
      ...(engineer ? [{
        "@type": "Person",
        "@id": `${root}engineers/${engineer.id}/#person`,
        name: engineer.displayName,
        description: engineerPresentation(engineer).summary[locale].join(' '),
        url,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        subjectOf: ["", "ko/"].map(prefix=>({"@id":`${root}${prefix}engineers/${engineer.id}/#webpage`})),
        ...(engineer.photo ? { image: new URL(engineer.photo, root).href } : {}),
        jobTitle: locale === "ko" ? engineer.titleKo || engineer.title : engineer.title,
        knowsAbout: engineer.skills,
        knowsLanguage: engineer.languages,
        ...(engineer.credentialsVerified && engineer.certifications.length ? { hasCredential: engineer.certifications.map(name => ({ "@type": "EducationalOccupationalCredential", name })) } : {}),
      }] : []),
      ...(article
        ? [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              headline: name,
              image: new URL(slug.includes('rack-and-stack') ? '/images/blog/rack-1200.webp' : '/images/blog/network-1200.webp', root).href,
              ...(newGuide
                ? { datePublished: "2026-12-07", dateModified: "2026-12-07" }
                : slug === 'insights/onsite-project-checklist' || slug === 'insights/network-change-readiness'
                  ? { datePublished: "2026-11-28", dateModified: "2026-11-28" }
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
