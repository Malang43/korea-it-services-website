import fs from 'node:fs';import assert from 'node:assert/strict';import ts from 'typescript';
const output=ts.transpileModule(fs.readFileSync('src/lib/indexing.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
const evaluate=env=>{const loaded={exports:{}};new Function('module','exports','process',output)(loaded,loaded.exports,{env});return loaded.exports;};
const approved={NODE_ENV:'production',NETLIFY:'true',CONTEXT:'production',NEXT_PUBLIC_SITE_URL:'https://onsiteitdesk.com',SEARCH_LAUNCH_APPROVED:'true',SEARCH_INDEXING_APPROVED:'true',CONTENT_PUBLICATION_APPROVED:'true'};
assert.equal(evaluate(approved).publicIndexing,true);
assert.equal(evaluate({NODE_ENV:'production',SITE_INDEXING_BUILD_APPROVED:'true'}).publicIndexing,true,'Accepted build decision survives missing runtime build CONTEXT');
assert.equal(evaluate({...approved,SITE_INDEXING_BUILD_APPROVED:'false'}).publicIndexing,false,'Preview/local compiled decision cannot be enabled by runtime flags');
for(const flag of ['SEARCH_LAUNCH_APPROVED','SEARCH_INDEXING_APPROVED','CONTENT_PUBLICATION_APPROVED'])assert.equal(evaluate({...approved,[flag]:'false'}).publicIndexing,false);
console.log('PASS approved indexing build decision, missing runtime context, preview isolation and launch gates; no production settings changed.');
