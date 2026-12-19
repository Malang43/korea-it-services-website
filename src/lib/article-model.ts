import { createHash } from "node:crypto";

export interface ArticleSection { heading: string; paragraphs: string[] }
export interface ArticleTranslation { title: string; description: string; seoTitle?: string; metaDescription?: string; primaryKeyword?: string; secondaryKeywords?: string[]; imageAlt?:string; sections: ArticleSection[] }
export interface Article {
  slug: string;
  category: string;
  author: string;
  image: string;
  en: ArticleTranslation;
  ko: ArticleTranslation;
  services: string[];
  engineers: string[];
  sources: { title: string; url: string }[];
  status: "draft" | "approved";
  publicationState?: "approved" | "scheduled";
  publishAt: string;
  updatedAt: string;
  /** Substantive revision to an article already public; not an editorial save/schedule time. */
  publicModifiedAt?: string;
  approvedAt?: string;
  approvedBy?: string;
  approvalDigest?: string;
}
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const safeText = (v: unknown, max = 20000): v is string => typeof v === "string" && v.trim().length > 0 && v.length <= max;
export function articleIssues(value: unknown): string[] {
  if (!value || typeof value !== "object") return ["Article must be an object"];
  const a = value as Article;
  const issues: string[] = [];
  if (!safeText(a.slug, 100) || !slugPattern.test(a.slug)) issues.push("slug");
  if (!safeText(a.author, 160) || !safeText(a.category, 80)) issues.push("author/category");
  if (!/^\/images\/[a-zA-Z0-9/_-]+\.(webp|png|jpg)$/.test(a.image || "")) issues.push("image must be an existing local asset path");
  for (const locale of ["en", "ko"] as const) {
    const t = a[locale];
    if(t?.imageAlt!==undefined&&!safeText(t.imageAlt,240))issues.push(`${locale} image alternative text`);
    if (t && ((t.seoTitle !== undefined && !safeText(t.seoTitle,180)) || (t.metaDescription !== undefined && !safeText(t.metaDescription,320)) || (t.primaryKeyword !== undefined && !safeText(t.primaryKeyword,120)) || (t.secondaryKeywords !== undefined && (!Array.isArray(t.secondaryKeywords) || t.secondaryKeywords.length > 15 || t.secondaryKeywords.some(k=>!safeText(k,120)))))) issues.push(`${locale} SEO fields`);
    if (!t || !safeText(t.title, 180) || !safeText(t.description, 320) || !Array.isArray(t.sections) || t.sections.length < 3 || t.sections.length > 30 || t.sections.some(s => !s || !safeText(s.heading, 180) || !Array.isArray(s.paragraphs) || !s.paragraphs.length || s.paragraphs.some(p => !safeText(p)))) issues.push(`${locale} complete translation`);
  }
  if (!Array.isArray(a.services) || a.services.some(s => !safeText(s,100) || !slugPattern.test(s))) issues.push("services");
  if (!Array.isArray(a.engineers) || a.engineers.some(id => !/^oit-[a-f0-9]{12}$/.test(id))) issues.push("engineers");
  if (!Array.isArray(a.sources) || a.sources.some(s => { try { const u = new URL(s.url); return !safeText(s.title, 200) || u.protocol !== "https:" || !!u.username || !!u.password; } catch { return true; } })) issues.push("sources");
  if (!["draft", "approved"].includes(a.status)) issues.push("status");
  if(a.publicationState!==undefined&&!['approved','scheduled'].includes(a.publicationState))issues.push('publicationState');
  const unscheduled=(a.status==='draft'||a.publicationState==='approved')&&a.publishAt==='';
  if (!unscheduled&&(!safeText(a.publishAt,80) || !Number.isFinite(Date.parse(a.publishAt)) || !/(?:[Zz]|[+-]\d{2}:\d{2})$/.test(a.publishAt))) issues.push("publishAt with explicit time zone");
  if (!safeText(a.updatedAt,80) || !Number.isFinite(Date.parse(a.updatedAt))) issues.push("updatedAt");
  if (a.publicModifiedAt !== undefined && (!safeText(a.publicModifiedAt,80) || !Number.isFinite(Date.parse(a.publicModifiedAt)))) issues.push("publicModifiedAt");
  return issues;
}
export function articleDigest(article: Article) {
  // Every editorial/scheduling change invalidates prior approval.
  const { slug, category, author, image, en, ko, services, engineers, sources, publishAt, updatedAt, publicationState, publicModifiedAt } = article;
  const canonical = (value: unknown): unknown => Array.isArray(value) ? value.map(canonical) : value && typeof value === "object" ? Object.fromEntries(Object.entries(value).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([key,item])=>[key,canonical(item)])) : value;
  return createHash("sha256").update(JSON.stringify(canonical({ slug, category, author, image, en, ko, services, engineers, sources, publishAt, updatedAt, publicationState, ...(publicModifiedAt?{publicModifiedAt}:{}) }))).digest("hex");
}
export function approvedArticle(article: Article) {
  return articleIssues(article).length === 0 && article.status === "approved" && safeText(article.approvedBy,160) && safeText(article.approvedAt,80) && Number.isFinite(Date.parse(article.approvedAt)) && article.approvalDigest === articleDigest(article);
}
export function publicArticles(values: unknown[], now = Date.now()) {
  const seen = new Set<string>();
  return values.filter((value): value is Article => articleIssues(value).length === 0).filter(article => {
    if (seen.has(article.slug)) throw new Error(`Duplicate article slug: ${article.slug}`);
    seen.add(article.slug);
    return approvedArticle(article) && article.publicationState!=='approved' && Date.parse(article.publishAt) <= now;
  }).sort((a,b) => Date.parse(b.publishAt) - Date.parse(a.publishAt));
}
export function scheduledInstant(date: string, time: string, timeZone: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) throw new Error("Use YYYY-MM-DD and HH:mm");
  const target = Date.parse(`${date}T${time}:00Z`);
  if (!Number.isFinite(target)) throw new Error("Invalid date/time");
  const formatter = new Intl.DateTimeFormat("en-CA", {timeZone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  let candidate = target;
  for (let i=0;i<4;i++) {
    const p = Object.fromEntries(formatter.formatToParts(new Date(candidate)).map(part=>[part.type,part.value]));
    const represented = Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`);
    candidate += target - represented;
  }
  const p = Object.fromEntries(formatter.formatToParts(new Date(candidate)).map(part=>[part.type,part.value]));
  if (`${p.year}-${p.month}-${p.day}` !== date || `${p.hour}:${p.minute}` !== time) throw new Error("Invalid or nonexistent local time; use an explicit offset");
  return new Date(candidate).toISOString();
}
