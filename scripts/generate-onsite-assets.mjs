import fs from "node:fs";
import ts from "typescript";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
function load(file) {
  const mod = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  new Function("exports", "require", "module", code)(
    mod.exports,
    (id) =>
      id.startsWith("@/") ? load("src/" + id.slice(2) + ".ts") : require(id),
    mod,
  );
  return mod.exports;
}
const { pages } = load("src/lib/routes.ts");
fs.writeFileSync(
  "verification/onsite-routes.json",
  JSON.stringify(
    pages.map((p) => ({ slug: p.slug, title: p.title })),
    null,
    2,
  ),
);
await import("./generate-official-brand-assets.mjs");
