import {connection} from 'next/server';
import {notFound} from 'next/navigation';
import {BlogArticle} from '@/components/koreatech/blog-pages';
import {draftReviewArticles} from '@/lib/blog-draft-review';
export default async function Page({params,searchParams}:{params:Promise<{slug:string}>;searchParams:Promise<{locale?:string}>}){
 await connection();const [{slug},search,articles]=await Promise.all([params,searchParams,draftReviewArticles()]),article=articles.find(a=>a.slug===slug);if(!article)notFound();
 return <BlogArticle locale={search.locale==='ko'?'ko':'en'} article={article} related={articles.filter(a=>a.category===article.category||a.services.some(s=>article.services.includes(s)))} previewBase="/admin/blog/review"/>;
}
