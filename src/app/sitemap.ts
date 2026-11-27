import type { MetadataRoute } from "next";
import { publicIndexing } from "@/lib/indexing";
import { pages, localizedPath } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!publicIndexing) return [];
  return pages.flatMap(page => (["en", "ko"] as const).map(locale => ({
    url: new URL(localizedPath(locale, page.slug), siteConfig.origin).href,
    alternates: { languages: {
      en: new URL(localizedPath("en", page.slug), siteConfig.origin).href,
      ko: new URL(localizedPath("ko", page.slug), siteConfig.origin).href,
      "x-default": new URL(localizedPath("en", page.slug), siteConfig.origin).href,
    } },
  })));
}
