import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { createRequire } from "node:module";
const require=createRequire(import.meta.url),cache=new Map();
/** Executes trusted repository TypeScript in the Node test process, never user code. */
export function loadTypeScript(file){file=path.resolve(file);if(cache.has(file))return cache.get(file);const mod={exports:{}};cache.set(file,mod.exports);const output=ts.transpileModule(fs.readFileSync(file,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;new Function("exports","require","module",output)(mod.exports,id=>id.startsWith(".")?loadTypeScript(path.resolve(path.dirname(file),id)+".ts"):id.startsWith("@/")?loadTypeScript("src/"+id.slice(2)+".ts"):require(id),mod);return mod.exports;}
