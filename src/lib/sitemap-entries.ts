import type { MetadataRoute } from "next";
import { pages, localizedPath } from "./routes";
import { searchEligible } from "./indexing";
import { siteConfig } from "./site-config";
import { fieldGuides } from "@/content/field-guides";
import { publicArticles } from "./article-model";
import {articleModificationDate} from './blog-presentation';
import { publishedEngineers } from './engineers';
import { engineerContentModified } from './engineer-profile-content';
import { engineeringGuidance,engineeringGuidanceModified } from '@/content/engineering-guidance';
import { pagePhotographs,photographSrc,photographContentModified } from '@/content/infrastructure-photographs';

export function sitemapEntries(enabled: boolean, blogEnabled: boolean, values: unknown[]): MetadataRoute.Sitemap {
  if (!enabled) return [];
  const articles = blogEnabled ? publicArticles(values) : [];
  // Only material page changes get a date; presentation-only changes do not
  // manufacture a fresh lastmod for every URL.
  const materialUpdates: Record<string, string> = {
    ...Object.fromEntries(pages.filter(page=>pagePhotographs(page.slug).length).map(page=>[page.slug,photographContentModified])),
    ...Object.fromEntries(publishedEngineers.map(e=>[`engineers/${e.id}`,engineerContentModified])),
    ...Object.fromEntries(Object.keys(engineeringGuidance).map(slug=>[`services/${slug}`,engineeringGuidanceModified])),
    '': '2026-12-22',
    // These service headings or visible introductions changed in this release.
    ...Object.fromEntries([
      'onsite-it-field-engineering', 'network-infrastructure', 'server-data-center',
      'desktop-euc-support', 'av-workplace-technology', 'it-asset-lifecycle',
      'it-equipment-supply-fiber-optics',
      'microsoft-endpoint-support', 'structured-cabling-migration',
    ].map(slug=>[`services/${slug}`, '2026-12-22'])),
    'services/remote-smart-hands': '2026-12-22',
    contact: '2026-12-17',
    'insights/onsite-project-checklist': '2026-12-17',
    'insights/rack-and-stack-readiness': '2026-12-17',
  };
  const entries = [
    ...pages.filter(p=>searchEligible(p.slug)).map(p=>({slug:p.slug,lastModified:materialUpdates[p.slug] ?? (fieldGuides.some(g=>p.slug===`insights/${g.slug}`)?"2026-12-07":undefined)})),
    ...(articles.length ? [{slug:"blog",lastModified:undefined},...articles.map(a=>({slug:`blog/${a.slug}`,lastModified:articleModificationDate(a)||a.publishAt}))] : []),
  ];
  return entries.flatMap(entry=>(["en","ko"] as const).map(locale=>({
    url:new URL(localizedPath(locale,entry.slug),siteConfig.origin).href,
    ...(entry.lastModified?{lastModified:entry.lastModified}:{}),
    ...(pagePhotographs(entry.slug).length?{images:pagePhotographs(entry.slug).map(photo=>new URL(photographSrc(photo),siteConfig.origin).href)}:{}),
    alternates:{languages:{en:new URL(localizedPath("en",entry.slug),siteConfig.origin).href,ko:new URL(localizedPath("ko",entry.slug),siteConfig.origin).href,"x-default":new URL(localizedPath("en",entry.slug),siteConfig.origin).href}},
  })));
}
