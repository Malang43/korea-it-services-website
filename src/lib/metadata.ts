import { indexingRobots, searchEligible } from "@/lib/indexing";
import { searchMetadata } from "@/content/search";
import { brandIcons } from "@/lib/brand-icons";
import type { Metadata } from "next";
import type { Locale, PageDefinition } from "@/types/site";
import { localizedPath } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";
import { publishedEngineers } from "@/lib/engineers";

export function pageMetadata(page: PageDefinition, locale: Locale): Metadata {
  const { title, description } = searchMetadata(page, locale);
  const path = localizedPath(locale, page.slug);
  const engineer = publishedEngineers.find(e => page.slug === `engineers/${e.id}`);
  const image = page.slug === "engineers" ? {
    url: "/home-share-image/",
    width: 1200,
    height: 630,
    alt: title,
  } : engineer?.photo ? {
    url: engineer.photo,
    alt: engineer.displayName,
  } : {
    url: `/page-share-image/${locale}--${page.slug.replaceAll("/", "--") || "home"}/`,
    width: 1200,
    height: 630,
    alt: title,
  };
  return {
    metadataBase: new URL(siteConfig.origin),
    title,
    description,
    // Netlify supplies COMMIT_REF at build time; confirms the actual served release.
    other: {
      "build-commit": process.env.COMMIT_REF || "local-review",
      ...(page.slug === "" && locale === "en"
        ? {
            ...(process.env.NAVER_SITE_VERIFICATION
              ? {
                  "naver-site-verification":
                    process.env.NAVER_SITE_VERIFICATION,
                }
              : {}),
            ...(process.env.BING_SITE_VERIFICATION
              ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
              : {}),
          }
        : {}),
    },
    ...(page.slug === "" &&
    locale === "en" &&
    process.env.GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
      : {}),
    icons: brandIcons(),
    alternates: {
      canonical: path,
      languages: {
        en: localizedPath("en", page.slug),
        ko: localizedPath("ko", page.slug),
        "x-default": localizedPath("en", page.slug),
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: siteConfig.name,
      locale: locale === "ko" ? "ko_KR" : "en_US",
      alternateLocale: locale === "ko" ? "en_US" : "ko_KR",
      images: engineer ? [image,{url:'/home-share-image/',width:1200,height:630,alt:'Onsite IT Desk official company branding'}] : [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: engineer ? [image,{url:'/home-share-image/',width:1200,height:630,alt:'Onsite IT Desk official company branding'}] : [image],
    },
    // Publication requires explicit approval; preview builds always stay noindex.
    robots: searchEligible(page.slug)
      ? indexingRobots
      : { index: false, follow: true },
  };
}
