import type { MetadataRoute } from "next";
import { pages, localizedPath } from "./routes";
import { searchEligible } from "./indexing";
import { siteConfig } from "./site-config";
import { fieldGuides } from "@/content/field-guides";
import { publicArticles } from "./article-model";

export function sitemapEntries(enabled: boolean, blogEnabled: boolean, values: unknown[]): MetadataRoute.Sitemap {
  if (!enabled) return [];
  const articles = blogEnabled ? publicArticles(values) : [];
  // Only material page changes get a date; presentation-only changes do not
  // manufacture a fresh lastmod for every URL.
  const materialUpdates: Record<string, string> = {
    '': '2026-12-17', contact: '2026-12-17',
    'insights/onsite-project-checklist': '2026-12-17',
    'insights/rack-and-stack-readiness': '2026-12-17',
  };
  const entries = [
    ...pages.filter(p=>searchEligible(p.slug)).map(p=>({slug:p.slug,lastModified:materialUpdates[p.slug] ?? (fieldGuides.some(g=>p.slug===`insights/${g.slug}`)?"2026-12-07":undefined)})),
    ...(articles.length ? [{slug:"blog",lastModified:undefined},...articles.map(a=>({slug:`blog/${a.slug}`,lastModified:a.updatedAt}))] : []),
  ];
  return entries.flatMap(entry=>(["en","ko"] as const).map(locale=>({
    url:new URL(localizedPath(locale,entry.slug),siteConfig.origin).href,
    ...(entry.lastModified?{lastModified:entry.lastModified}:{}),
    alternates:{languages:{en:new URL(localizedPath("en",entry.slug),siteConfig.origin).href,ko:new URL(localizedPath("ko",entry.slug),siteConfig.origin).href,"x-default":new URL(localizedPath("en",entry.slug),siteConfig.origin).href}},
  })));
}
