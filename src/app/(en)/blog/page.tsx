import { connection } from "next/server";
import { BlogIndex, blogMetadata } from "@/components/koreatech/blog-pages";
import { getArticles } from "@/lib/article-provider";
export async function generateMetadata() { await connection(); return blogMetadata("en",undefined,(await getArticles()).length>0); }
export default async function Page({searchParams}:{searchParams:Promise<{q?:string;category?:string;page?:string}>}) {
  await connection();
  const search=await searchParams;
  return <BlogIndex locale="en" articles={await getArticles()} query={typeof search.q==='string'?search.q.slice(0,120):''} category={typeof search.category==='string'?search.category.slice(0,80):''} page={Number(search.page)||1}/>;
}
