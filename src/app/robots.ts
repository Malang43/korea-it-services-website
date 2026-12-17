import type { MetadataRoute } from "next";
import { publicIndexing } from "@/lib/indexing";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  // Permit access so crawlers can read each unfinished page's noindex metadata.
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/verification/", "/admin/"] },
      // OpenAI documents GPTBot (training) separately from OAI-SearchBot (search).
      // No new training permission is granted as part of this SEO release.
      { userAgent: "GPTBot", disallow: "/" },
    ],
    ...(publicIndexing ? { sitemap: `${siteConfig.origin}/sitemap.xml` } : {}),
  };
}
