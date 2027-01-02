import {publicArticles,type Article} from './article-model';
import {articleServiceAssociations} from './article-service-associations';
export function relatedArticlesFor(articles:Article[],filter:{service?:string;engineer?:string},now=Date.now()) {
 return publicArticles(articles,now).filter(a=>filter.engineer?a.engineers.includes(filter.engineer):!!filter.service&&(a.services.includes(filter.service)||articleServiceAssociations[a.slug]?.includes(filter.service)))
  .sort((a,b)=>Number(!!filter.service&&!!articleServiceAssociations[b.slug]?.includes(filter.service))-Number(!!filter.service&&!!articleServiceAssociations[a.slug]?.includes(filter.service))).slice(0,4);
}
