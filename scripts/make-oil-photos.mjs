// Photographs the 3D bottle in each oil's own colour. Run it after changing the bottle or adding oils:
//   npm run build, then npm start -- --port 3100, then in another terminal: npm run oil-photos
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { withoutBackground } from "./transparent.mjs";

const address = process.argv[2] ?? "http://localhost:3100";
const source = readFileSync("src/data/local/products.ts", "utf8");
const oils = [...source.matchAll(/name: "([^"]+)"[\s\S]*?liquidColor: "#([0-9a-f]{6})"/gi)].map(
  ([, name, colour]) => ({ slug: name.toLowerCase().replaceAll(" ", "-"), colour }),
);

mkdirSync("public/images/bottles", { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: process.platform === "win32" ? ["--use-angle=d3d11", "--ignore-gpu-blocklist"] : [],
});
const page = await browser.newPage({
  viewport: { width: 800, height: 1000 },
  deviceScaleFactor: 2,
});
for (const { slug, colour } of oils) {
  await page.goto(`${address}/styleguide/bottle?colour=${colour}`);
  await page.waitForSelector("[data-photo=ready]");
  const picture = await withoutBackground(await page.screenshot(), 1200, 1500);
  const { size } = await picture
    .webp({ quality: 88, smartSubsample: true })
    .toFile(`public/images/bottles/${slug}.webp`);
  console.log(slug, `${Math.round(size / 1024)} KB`);
}
await browser.close();
