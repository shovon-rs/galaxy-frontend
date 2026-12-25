// Takes a 1200 x 630 picture of the opening screen, for links shared in messages and social media.
// Run "npm run build" first.
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const port = 3107;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", port], {
  stdio: ["ignore", "pipe", "inherit"],
});
try {
  await new Promise((resolve) =>
    server.stdout.on("data", (data) => /Ready/.test(data) && resolve()),
  );
  const browser = await chromium.launch({ channel: process.env.CI ? undefined : "chrome" });
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  await page.goto(`http://localhost:${port}`, { waitUntil: "networkidle" });
  await page.screenshot({
    path: "src/app/[locale]/opengraph-image.jpg",
    type: "jpeg",
    quality: 85,
  });
  await browser.close();
} finally {
  server.kill();
}
