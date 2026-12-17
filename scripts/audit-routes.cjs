/* eslint-disable @typescript-eslint/no-require-imports -- Load the TypeScript route inventory for Node audit scripts. */
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const cache = new Map();
function load(file) {
  file = path.resolve(file);
  if(file.endsWith(".json.ts"))file=file.slice(0,-3);
  if(file.endsWith(".json"))return JSON.parse(fs.readFileSync(file,"utf8"));
  if (cache.has(file)) return cache.get(file);
  const mod = { exports: {} };
  cache.set(file, mod.exports);
  const output = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const localRequire = id => id.startsWith('@/') ? load(`src/${id.slice(2)}.ts`) : id.startsWith('.') ? load(path.resolve(path.dirname(file), id + '.ts')) : require(id);
  new Function('exports', 'require', 'module', output)(mod.exports, localRequire, mod);
  return mod.exports;
}
module.exports = load('src/lib/routes.ts').pages;
