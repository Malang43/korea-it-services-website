import {publicArticles,type Article} from './article-model';
export function relatedArticlesFor(articles:Article[],filter:{service?:string;engineer?:string},now=Date.now()) {
 return publicArticles(articles,now).filter(a=>filter.engineer?a.engineers.includes(filter.engineer):!!filter.service&&a.services.includes(filter.service)).slice(0,4);
}
