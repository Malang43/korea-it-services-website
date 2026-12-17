import type { MetadataRoute } from "next";
import { publicIndexing } from "@/lib/indexing";
import { getArticles } from "@/lib/article-provider";
import { sitemapEntries } from "@/lib/sitemap-entries";
import { connection } from "next/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  if (!publicIndexing) return [];
  return sitemapEntries(true, process.env.BLOG_PUBLICATION_APPROVED === "true", await getArticles());
}
