import { connection } from "next/server";
import { notFound } from "next/navigation";
import { BlogArticle, blogMetadata } from "@/components/koreatech/blog-pages";
import { getArticles } from "@/lib/article-provider";
type Props={params:Promise<{slug:string}>};
async function articleFor(params:Props['params']) { await connection(); const {slug}=await params; const article=(await getArticles()).find(a=>a.slug===slug); if(!article)notFound(); return article; }
export async function generateMetadata({params}:Props) { return blogMetadata('ko',await articleFor(params)); }
export default async function Page({params}:Props) {
 const article=await articleFor(params);
 const articles=await getArticles(),related=articles.filter(a=>a.slug!==article.slug&&(a.category===article.category||a.services.some(s=>article.services.includes(s)))).slice(0,3);
 return <BlogArticle locale="ko" article={article} related={related} availableArticleSlugs={articles.map(a=>a.slug)}/>;
}
