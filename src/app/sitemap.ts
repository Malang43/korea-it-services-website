import type { MetadataRoute } from "next";
import { publicIndexing, searchEligible } from "@/lib/indexing";
import { pages, localizedPath } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";
import { fieldGuides } from "@/content/field-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!publicIndexing) return [];
  return pages
    .filter((page) => searchEligible(page.slug))
    .flatMap((page) =>
      (["en", "ko"] as const).map((locale) => ({
        url: new URL(localizedPath(locale, page.slug), siteConfig.origin).href,
        // Only these newly authored guides have a known editorial publication date.
        ...(fieldGuides.some((guide) => page.slug === `insights/${guide.slug}`)
          ? { lastModified: "2026-12-07" }
          : {}),
        alternates: {
          languages: {
            en: new URL(localizedPath("en", page.slug), siteConfig.origin).href,
            ko: new URL(localizedPath("ko", page.slug), siteConfig.origin).href,
            "x-default": new URL(
              localizedPath("en", page.slug),
              siteConfig.origin,
            ).href,
          },
        },
      })),
    );
}
