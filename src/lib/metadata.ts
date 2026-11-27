import { indexingRobots } from "@/lib/indexing";
import type { Metadata } from "next";
import type { Locale, PageDefinition } from "@/types/site";
import { localizedPath } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";

export function pageMetadata(page: PageDefinition, locale: Locale): Metadata {
  const title = `${page.title[locale]} | ${siteConfig.name}`;
  const description = page.description[locale];
  const path = localizedPath(locale, page.slug);
  return {
    metadataBase: new URL(siteConfig.origin), title, description,
    // No authorized brand favicon yet; prevent an automatic /favicon.ico 404.
    icons: { icon: siteConfig.faviconPath || "data:," },
    alternates: { canonical: path, languages: { en: localizedPath("en", page.slug), ko: localizedPath("ko", page.slug), "x-default": localizedPath("en", page.slug) } },
    openGraph: { title, description, url: path, type: "website", siteName: siteConfig.name, locale: locale === "ko" ? "ko_KR" : "en_US", alternateLocale: locale === "ko" ? "en_US" : "ko_KR" },
    twitter: { card: "summary", title, description },
    // Publication requires explicit approval; preview builds always stay noindex.
    robots: indexingRobots,
  };
}
