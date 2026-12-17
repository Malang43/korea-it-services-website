import fs from 'node:fs';
const root='verification/consolidated',escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Onsite IT Desk — before and after</title><style>body{font:16px Arial;color:#142438;max-width:1500px;margin:auto;padding:24px;background:#f4f6f8}h1{font-size:32px}section{margin:30px 0;background:white;border:1px solid #dce2e8;padding:20px}figure{margin:0;min-width:0}img{display:block;max-width:100%;height:auto;border:1px solid #dce2e8}figcaption{margin:12px 0;font-weight:bold}.pair{display:grid;grid-template-columns:1fr 1fr;gap:20px}a{color:#005fcc}nav{display:flex;gap:16px;flex-wrap:wrap}@media(max-width:700px){.pair{grid-template-columns:1fr}}</style><h1>Onsite IT Desk — consolidated visual review</h1><p>Actual rendered site. Section captures suppress sticky/floating controls to reveal the complete section; full-page captures preserve the actual layout. The baseline had no dedicated emergency section.</p><nav>';
for(const locale of ['en','ko'])for(const width of [1920,1366,768,390])html+=`<a href="#${locale}-${width}">${locale.toUpperCase()} · ${width}px</a>`;html+='</nav>';
for(const locale of ['en','ko'])for(const width of [1920,1366,768,390]){
 html+=`<section id="${locale}-${width}"><h2>${locale.toUpperCase()} · ${width}px</h2>`;
 for(const name of ['header','engineers','how','scope','emergency','footer','full']){
  html+=`<h3>${escape(name)}</h3><div class="pair">`;
  for(const stage of ['before','after']){const file=`${stage}/${locale}-${width}-${name}.png`;html+=`<figure><figcaption>${stage}</figcaption>${fs.existsSync(root+'/'+file)?`<a href="${file}"><img loading="lazy" src="${file}" alt="${locale} ${width}px ${name} ${stage}"></a>`:'<p>No dedicated section in the baseline. See the full-page capture below.</p>'}</figure>`;}html+='</div>';
 }html+='</section>';
}html+='</html>';fs.writeFileSync(root+'/review.html',html);console.log('Saved bilingual before/after screenshot gallery for all four requested widths.');
