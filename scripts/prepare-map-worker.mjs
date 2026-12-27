import fs from 'node:fs';
const pkg=JSON.parse(fs.readFileSync('node_modules/maplibre-gl/package.json','utf8'));
fs.mkdirSync('public/maps',{recursive:true});
fs.copyFileSync('node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs',`public/maps/maplibre-gl-worker-${pkg.version}.mjs`);
fs.copyFileSync('node_modules/maplibre-gl/LICENSE.txt','public/maps/MapLibre-LICENSE.txt');
console.log(`Prepared same-origin MapLibre ${pkg.version} worker. Loaded only with the map.`);
