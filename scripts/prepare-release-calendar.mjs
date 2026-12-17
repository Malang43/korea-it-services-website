import fs from 'node:fs';
const {payload}=JSON.parse(fs.readFileSync('verification/final-release/live-editorial-store.json','utf8'));
const supplied=process.argv[2],deployment=supplied?Date.parse(supplied):NaN;
if(supplied&&!Number.isFinite(deployment))throw new Error('Supply a confirmed successful deployment ISO timestamp, or omit it for the relative plan');
let first;
if(supplied){first=Math.floor((deployment+9*3600000)/86400000)*86400000;if(first<=deployment)first+=86400000;}
const q=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const format=(time,zone)=>new Intl.DateTimeFormat('en-CA',{timeZone:zone,dateStyle:'medium',timeStyle:'short'}).format(new Date(time));
const rows=payload.articles.map((a,i)=>[i+1,a.slug,a.en.title,a.ko.title,first?format(first+i*86400000,'Asia/Seoul'):`Day${i+1} at09:00 after release acceptance`,first?format(first+i*86400000,'Asia/Karachi'):`Day${i+1} at05:00 after release acceptance`,'EN + KO together',a.status==='approved'?'Revalidate approval before scheduling':'Editorial approval required; not scheduled']);
fs.writeFileSync('final-release-30-day-calendar.csv',[['Day','Slug','English title','Korean title','KST publication slot','PKT publication slot','Languages','Current readiness'],...rows].map(r=>r.map(q).join(',')).join('\n')+'\n');
console.log(`Prepared${rows.length} ${first?'dated':'relative'} publication slots; no database writes or scheduling.`);
