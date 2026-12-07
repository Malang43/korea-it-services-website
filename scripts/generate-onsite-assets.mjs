import fs from "node:fs";
import ts from "typescript";
import { createRequire } from "node:module";
import sharp from "sharp";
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
await sharp("public/icons/favicon.svg")
  .resize(180)
  .png()
  .toFile("public/icons/apple-touch-icon.png");
// ICO container wraps a PNG image, supported by modern browsers.
const png = await sharp("public/icons/favicon.svg").resize(32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 32;
header[7] = 32;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
fs.writeFileSync("public/icons/favicon.ico", Buffer.concat([header, png]));
