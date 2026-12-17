import fs from 'node:fs';
import {loadTypeScript} from './test-loader.mjs';
const config=loadTypeScript('next.config.ts').default;
const redirects=await config.redirects();
const cases=[...redirects.map(r=>({url:new URL(r.source,'https://onsiteitdesk.com').href,expected:new URL(r.destination,'https://onsiteitdesk.com').href})),{url:'http://onsiteitdesk.com/',expected:'https://onsiteitdesk.com/'},{url:'https://www.onsiteitdesk.com/',expected:'https://onsiteitdesk.com/'}];
let cursor=0;const results=[];
await Promise.all(Array.from({length:4},async()=>{
 while(cursor<cases.length){const test=cases[cursor++],steps=[];let current=test.url;let error;
  try{for(let i=0;i<6;i++){const response=await fetch(current,{redirect:'manual',signal:AbortSignal.timeout(15000)});const location=response.headers.get('location');steps.push({url:current,status:response.status,location});await response.body?.cancel();if(![301,302,303,307,308].includes(response.status))break;if(!location)throw new Error('Redirect has no location');const next=new URL(location,current);if(!['onsiteitdesk.com','www.onsiteitdesk.com'].includes(next.hostname))throw new Error('Unexpected redirect host');current=next.href;}}
  catch(e){error=e.message;}
  results.push({...test,steps,error,pass:!error&&steps.at(-1)?.status===200&&current===test.expected&&[301,308].includes(steps[0]?.status)});
 }
}));
fs.writeFileSync('verification/seo-2026-12-15/public-redirect-chains.json',JSON.stringify({checkedAt:new Date().toISOString(),results},null,2));
const failures=results.filter(r=>!r.pass);console.log(JSON.stringify({cases:results.length,passed:results.length-failures.length,failures}));if(failures.length)process.exitCode=1;
