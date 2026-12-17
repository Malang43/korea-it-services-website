import fs from 'node:fs';
import path from 'node:path';
import { loadTypeScript } from './test-loader.mjs';
const { articleIssues, articleDigest, scheduledInstant } = loadTypeScript('src/lib/article-model.ts');
const file = 'content/articles.json';
const articles = JSON.parse(fs.readFileSync(file, 'utf8'));
const [command = 'list', slug, ...options] = process.argv.slice(2);
const get = name => options[options.indexOf(name) + 1];
if (command === 'list') console.table(articles.map(a => ({slug:a.slug,status:a.status,publishAt:a.publishAt})));
else if (command === 'validate') {
  const seen = new Set();
  for (const article of articles) {
    const issues = articleIssues(article);
    if (issues.length || seen.has(article.slug)) throw new Error(`${article.slug}: ${issues.join(', ')} / duplicate check`);
    if (!fs.existsSync(path.join('public',article.image))) throw new Error(`Missing image: ${article.image}`);
    seen.add(article.slug);
  }
  console.log(`PASS ${articles.length} bilingual articles; unique slugs and local images`);
} else {
  const article = articles.find(a => a.slug === slug);
  if (!article) throw new Error('Unknown slug');
  if (command === 'approve') {
    if (!options.includes('--reviewer') || !options.includes('--at')&&!options.includes('--on')) throw new Error('Use approve SLUG --reviewer NAME --at ISO_TIMESTAMP_WITH_OFFSET or --on YYYY-MM-DD');
    const schedule=JSON.parse(fs.readFileSync('content/editorial-config.json','utf8'));
    article.publishAt = options.includes('--at') ? get('--at') : scheduledInstant(get('--on'),process.env.BLOG_PUBLISH_TIME||schedule.publicationTime,process.env.BLOG_TIMEZONE||schedule.timeZone);
    article.updatedAt = new Date().toISOString();
    article.approvedAt = article.updatedAt;
    article.approvedBy = get('--reviewer');
    article.status = 'approved';
    const issues = articleIssues(article);
    if (issues.length) throw new Error(issues.join(', '));
    article.approvalDigest = articleDigest(article);
    fs.writeFileSync(file,JSON.stringify(articles,null,2)+'\n');
    console.log('Approved locally. This command does not publish or deploy.');
  } else if (command === 'draft') {
    article.status = 'draft';
    delete article.approvedAt; delete article.approvedBy; delete article.approvalDigest;
    fs.writeFileSync(file,JSON.stringify(articles,null,2)+'\n');
  } else if (command === 'preview') {
    const locale = options[0] === 'ko' ? 'ko' : 'en';
    const t = article[locale];
    const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
    fs.mkdirSync('verification/article-previews',{recursive:true});
    const destination = `verification/article-previews/${slug}-${locale}.html`;
    fs.writeFileSync(destination,`<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>${escape(t.title)}</title><style>body{font:18px/1.7 system-ui;max-width:850px;margin:3rem auto;padding:1rem;color:#14283f}h1,h2{color:#0b1426}aside{padding:1rem;background:#edf5fc}img{max-width:100%}</style><aside>PRIVATE LOCAL DRAFT · ${escape(article.status)} · scheduled ${escape(article.publishAt)}</aside><h1>${escape(t.title)}</h1><p>${escape(t.description)}</p><p>${escape(article.author)}</p>${t.sections.map(s=>`<h2>${escape(s.heading)}</h2>${s.paragraphs.map(p=>`<p>${escape(p)}</p>`).join('')}`).join('')}<h2>Sources</h2><ul>${article.sources.map(s=>`<li><a href="${escape(s.url)}">${escape(s.title)}</a></li>`).join('')}</ul></html>`);
    console.log(destination);
  } else throw new Error('Use list, validate, preview, approve or draft');
}
