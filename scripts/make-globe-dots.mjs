// Makes src/three/objects/land-dots.ts from public-domain Natural Earth map data.
// The result is saved in the project, so this only runs again to change the number of dots:
//   npm install --no-save world-atlas topojson-client d3-geo && node scripts/make-globe-dots.mjs
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(join(process.cwd(), "package.json"));
const { geoContains } = await import(
  new URL(`file:///${require.resolve("d3-geo").replaceAll("\\", "/")}`)
);
const { feature } = require("topojson-client");
const atlas = require("world-atlas/land-110m.json");
const land = feature(atlas, atlas.objects.land);

const POINTS = 9000;
const golden = Math.PI * (3 - Math.sqrt(5));
const dots = [];
for (let i = 0; i < POINTS; i++) {
  const latitude = (Math.asin(1 - (2 * (i + 0.5)) / POINTS) * 180) / Math.PI;
  const longitude = (((((i * golden * 180) / Math.PI + 180) % 360) + 360) % 360) - 180;
  if (latitude > -60 && geoContains(land, [longitude, latitude]))
    dots.push(latitude * 100, longitude * 100);
}
const base64 = Buffer.from(Int16Array.from(dots, Math.round).buffer).toString("base64");
const target = process.argv[2] ?? "src/three/objects/land-dots.ts";
writeFileSync(
  target,
  `// Made by scripts/make-globe-dots.mjs. Pairs of latitude and longitude, in hundredths of a degree.\nexport const landDots =\n  "${base64}";\n`,
);
console.log(`${dots.length / 2} dots`);
