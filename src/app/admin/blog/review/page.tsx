import {connection} from 'next/server';
import {BlogIndex} from '@/components/koreatech/blog-pages';
import {draftReviewArticles} from '@/lib/blog-draft-review';
export default async function Page({searchParams}:{searchParams:Promise<{locale?:string;q?:string;category?:string;page?:string}>}){
 await connection();const search=await searchParams,locale=search.locale==='ko'?'ko':'en';
 return <BlogIndex locale={locale} articles={await draftReviewArticles()} query={search.q?.slice(0,120)||''} category={search.category?.slice(0,80)||''} page={Number(search.page)||1} previewBase="/admin/blog/review"/>;
}
