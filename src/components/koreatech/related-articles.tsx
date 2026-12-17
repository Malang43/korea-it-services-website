import { connection } from 'next/server';
import { getArticles } from '@/lib/article-provider';
import { localizedPath } from '@/lib/routes';
import type { Locale } from '@/types/site';
import {relatedArticlesFor} from '@/lib/related-article-selection';
export async function RelatedArticles({locale,service,engineer}:{locale:Locale;service?:string;engineer?:string}){
  if(process.env.BLOG_PUBLICATION_APPROVED!=='true')return null;
  await connection();
  const articles=relatedArticlesFor(await getArticles(),{service,engineer});
  if(!articles.length)return null;
  return <section><h2>{locale==='ko'?'관련 실무 자료':'Related practical resources'}</h2><ul>{articles.map(a=><li key={a.slug}><a href={localizedPath(locale,`blog/${a.slug}`)}>{a[locale].title}</a></li>)}</ul></section>;
}
