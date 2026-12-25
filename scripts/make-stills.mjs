// Photographs the 3D scenes to make the still images used before, or instead of, the 3D.
// Run it again after changing the bottle, oil or globe:
//   npm run build, then npm start -- --port 3100, then in another terminal: npm run stills
import { chromium } from "@playwright/test";
import { withoutBackground } from "./transparent.mjs";

const address = process.argv[2] ?? "http://localhost:3100";
const stills = [
  { name: "bottle", time: 1.8, width: 900, height: 1400 },
  { name: "notes", time: 3.6, width: 900, height: 1400 },
  { name: "sizes", time: 4.8, width: 1400, height: 1000 },
  { name: "globe", time: 6, width: 1000, height: 1000 },
];

const browser = await chromium.launch({
  channel: "chrome",
  args: process.platform === "win32" ? ["--use-angle=d3d11", "--ignore-gpu-blocklist"] : [],
});
const page = await browser.newPage({
  viewport: { width: 1800, height: 1000 },
  deviceScaleFactor: 2,
});
await page.goto(`${address}/?quality=high`);
await page.evaluate(() => scrollTo(0, 2)); // the 3D starts with the first scroll
await page.waitForSelector("[data-stage=ready]");

for (const { name, time, width, height } of stills) {
  await page.evaluate((to) => {
    const story = document.querySelector("[data-stage]");
    const start = story.offsetTop - 64; // the header covers the top 64 pixels
    const distance = story.offsetHeight + 64 - innerHeight;
    scrollTo({ top: start + Math.floor((distance * to) / 6), behavior: "instant" });
  }, time);
  await page.waitForTimeout(1300);
  const clip = await page.locator(`[data-still=${name}]`).boundingBox();
  const photo = await page.screenshot({ clip });
  const file = `public/images/${name}-still.webp`;
  const picture = await withoutBackground(photo, width, height);
  const { size } = await picture.webp({ quality: 88 }).toFile(file);
  console.log(`${file} ${Math.round(size / 1024)} KB`);
}
await browser.close();
