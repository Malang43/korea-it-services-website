import "server-only";
import {cache} from 'react';
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { publicArticles, type Article } from "./article-model";
import { supabaseConfig } from './editorial-store';

async function readArticles(): Promise<Article[]> {
  // The content integration stays inactive until explicitly enabled for release.
  if (process.env.BLOG_PUBLICATION_APPROVED !== "true") return [];
  let values: unknown[];
  if (process.env.CMS_PROVIDER === "mock") {
    if (process.env.NETLIFY === "true" || process.env.VERCEL) throw new Error("Mock content provider is local-only");
    const fixture=process.env.CMS_MOCK_FILE;
    if (fixture && fixture !== "verification/blog-preview-fixture.json") throw new Error("Unknown local mock fixture");
    // Literal paths keep Next's server file tracing out of unrelated workspace files.
    const source = fixture ? join(process.cwd(), "verification", "blog-preview-fixture.json") : join(process.cwd(), "content", "articles.json");
    if(fixture) values=JSON.parse(await readFile(source,'utf8'));
    else {
      try { values=JSON.parse(await readFile(join(process.cwd(),'verification','cms-local-store.json'),'utf8')).payload.articles; }
      catch(error){if((error as NodeJS.ErrnoException).code!=='ENOENT')throw error;values=JSON.parse(await readFile(source,'utf8'));}
    }
  } else if(process.env.CMS_PROVIDER==='supabase') {
    const {url,headers}=supabaseConfig();
    // The database projection is time-sensitive: never persist an empty pre-publication
    // result across a scheduled release or retain a withdrawn article in the Data Cache.
    const response=await fetch(`${url}/rest/v1/rpc/read_public_blog_store`,{headers,cache:'no-store',signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw new Error('CMS read failed');
    values=await response.json();
  } else if (process.env.CMS_PROVIDER === "contentful") {
    const { CONTENTFUL_SPACE_ID: space, CONTENTFUL_ENVIRONMENT: environment = "master", CONTENTFUL_DELIVERY_TOKEN: token } = process.env;
    if (!/^[a-zA-Z0-9]+$/.test(space || "") || !/^[a-zA-Z0-9_-]+$/.test(environment) || !token) throw new Error("Contentful configuration is incomplete");
    const query = new URLSearchParams({ content_type: "article", "fields.status": "approved", limit: "1000", include: "0" });
    const response = await fetch(`https://cdn.contentful.com/spaces/${space}/environments/${environment}/entries?${query}`, { headers: { Authorization: `Bearer ${token}` }, next: { revalidate: 60, tags: ["articles"] }, signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error("CMS read failed");
    const data = await response.json();
    if (!Array.isArray(data.items) || data.total > 1000) throw new Error("Invalid or oversized CMS collection; configure pagination before expansion");
    values = data.items.map((item: {fields?: {payload?: unknown}}) => item.fields?.payload);
  } else if (process.env.CMS_PROVIDER === "sanity") {
    const { SANITY_PROJECT_ID: project, SANITY_DATASET: dataset, SANITY_READ_TOKEN: token } = process.env;
    if (!/^[a-z0-9]+$/.test(project || "") || !/^[a-z0-9_-]+$/.test(dataset || "") || !token) throw new Error("Private Sanity dataset configuration is incomplete");
    const query = '*[_type == "article" && !(_id in path("drafts.**")) && status == "approved"]{slug,category,author,image,en,ko,services,engineers,sources,status,publishAt,updatedAt,publicModifiedAt,approvedAt,approvedBy,approvalDigest}';
    // Cached private read; raw HTML and draft records are never forwarded to clients.
    const response = await fetch(`https://${project}.api.sanity.io/v2025-02-19/data/query/${dataset}?${new URLSearchParams({ query, perspective: "published" })}`, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 60, tags: ["articles"] },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("CMS read failed");
    values = (await response.json()).result;
  } else return [];
  if (!Array.isArray(values)) throw new Error("CMS returned invalid article collection");
  return publicArticles(values);
}
// Deduplicate metadata/page/related reads within one render, never across requests.
export const getArticles=cache(readArticles);
