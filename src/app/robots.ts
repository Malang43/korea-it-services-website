import type { MetadataRoute } from "next";
import { publicIndexing } from "@/lib/indexing";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  // Permit access so crawlers can read each unfinished page's noindex metadata.
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/verification/"] }],
    ...(publicIndexing ? { sitemap: `${siteConfig.origin}/sitemap.xml` } : {}) };
}
