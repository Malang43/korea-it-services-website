import fs from 'node:fs';
import zlib from 'node:zlib';
import pages from './audit-routes.cjs';
const out = 'verification/performance-2026-12-08';
fs.mkdirSync(out, { recursive: true });
const chunks = fs.readdirSync('.next/static/chunks').filter(n => n.endsWith('.js')).map(file => {
  const data = fs.readFileSync(`.next/static/chunks/${file}`);
  return { file, bytes: data.length, gzip: zlib.gzipSync(data).length, hasRequestForm: data.includes('Detailed work description'), hasServiceDescriptions: data.includes('Practical onsite assistance'), hasLightbox: data.includes('Close photograph') };
});
const scripts = html => [...html.matchAll(/<script\b([^>]*)>/g)].filter(m => !/nomodule/i.test(m[1])).map(m => m[1].match(/src="([^"]+)"/)?.[1]?.split('/').pop()).filter(Boolean);
const currentHtml = fs.readFileSync('.next/server/app/index.html', 'utf8');
const initial = chunks.filter(c => scripts(currentHtml).includes(c.file));
const beforeChunks = JSON.parse(fs.readFileSync(`${out}/bundle-before.json`, 'utf8'));
const beforeHtml = fs.readFileSync(`${out}/production/html-en-home.html`, 'utf8');
const before = beforeChunks.filter(c => scripts(beforeHtml).includes(c.file));
const headings = [];
for (const locale of ['en', 'ko']) for (const { slug } of pages) {
  const file = `.next/server/app/${locale === 'ko' ? (slug ? 'ko/' + slug : 'ko') : (slug || 'index')}.html`;
  const html = fs.readFileSync(file, 'utf8');
  headings.push({ route: `${locale === 'ko' ? '/ko' : ''}/${slug ? slug + '/' : ''}`, h1Count: [...html.matchAll(/<h1\b/g)].length, headings: [...html.matchAll(/<(h[123])\b[^>]*>(.*?)<\/\1>/gs)].map(m => ({ level: m[1], text: m[2].replace(/<br\s*\/?\s*>/g, ' ').replace(/<[^>]*>/g, '').replaceAll('&amp;', '&') })) });
}
const total = items => ({ bytes: items.reduce((n,c) => n + c.bytes, 0), estimatedGzip: items.reduce((n,c) => n + c.gzip, 0) });
const output = { chunks, initial, before, totals: { before: total(before), after: total(initial) }, headings, fontBytes: fs.statSync('public/fonts/pretendard/LocalKoreanSubset.woff2').size };
fs.writeFileSync(`${out}/build-artifacts.json`, JSON.stringify(output, null, 2));
console.log(JSON.stringify({ routes: headings.length, badH1: headings.filter(h => h.h1Count !== 1), totals: output.totals, initialAppCode: initial.filter(c => c.hasRequestForm || c.hasServiceDescriptions || c.hasLightbox), fontBytes: output.fontBytes }));
