// Photographs the 3D scenes to make the still images used before, or instead of, the 3D.
// Run it again after changing the bottle, oil or globe:
//   npm run build, then npm start -- --port 3100, then in another terminal: npm run stills
import { chromium } from "@playwright/test";
import sharp from "sharp";

const address = process.argv[2] ?? "http://localhost:3100";
const background = [243, 244, 244];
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
await page.waitForSelector("[data-stage=ready]");

for (const { name, time, width, height } of stills) {
  await page.evaluate((to) => {
    const story = document.querySelector("[data-stage]");
    const distance = story.offsetTop + story.offsetHeight - innerHeight;
    scrollTo({ top: Math.floor((distance * to) / 6), behavior: "instant" });
  }, time);
  await page.waitForTimeout(1300);
  const clip = await page.locator(`[data-still=${name}]`).boundingBox();
  const photo = await page.screenshot({ clip });
  const { data } = await sharp(photo)
    .resize(width, height, { fit: "fill" })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Pixels that match the page become transparent, so no edge shows around the picture.
  for (let i = 0; i < data.length; i += 4) {
    const difference = Math.max(...background.map((value, c) => Math.abs(data[i + c] - value)));
    data[i + 3] = Math.min(255, difference * 40);
  }
  const file = `public/images/${name}-still.webp`;
  const { size } = await sharp(data, { raw: { width, height, channels: 4 } })
    .webp({ quality: 88 })
    .toFile(file);
  console.log(`${file} ${Math.round(size / 1024)} KB`);
}
await browser.close();
