import type { Locator } from "@playwright/test";
import { expect, test } from "./test";

/** The button is only for keyboard users: it is invisible until it has the focus. */
async function pauseByKeyboard(button: Locator) {
  // It appears once the video plays, which takes Safari some seconds on a busy computer.
  await expect(button).toHaveCSS("opacity", "0", { timeout: 15_000 });
  await button.scrollIntoViewIfNeeded();
  await button.focus();
  await button.press("Enter");
}

test("the opening video plays silently, pauses on request and stops off screen", async ({
  page,
}) => {
  await page.goto("/?quality=static");
  const video = page.locator("[data-hero] video");
  const isPaused = () => video.evaluate((element: HTMLVideoElement) => element.paused);

  await expect(page.getByRole("button", { name: "Pause video" })).toBeVisible();
  expect(await video.evaluate((element: HTMLVideoElement) => element.muted)).toBe(true);

  await page.evaluate(() => scrollTo({ top: innerHeight * 2, behavior: "instant" }));
  await expect.poll(isPaused).toBe(true);
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect.poll(isPaused).toBe(false);

  await pauseByKeyboard(page.getByRole("button", { name: "Pause video" }));
  await expect(page.getByRole("button", { name: "Play video" })).toBeVisible();
  expect(await isPaused()).toBe(true);
});

for (const [width, height] of [
  [320, 568],
  [390, 664],
  [768, 1024],
]) {
  test(`the whole bottle stands above the title at ${width} x ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/?quality=static");
    const picture = (await page.locator("[data-hero] img").boundingBox())!;
    const title = (await page.locator("[data-hero] h1").boundingBox())!;
    expect(picture.width).toBeGreaterThan(150);
    // In the tall film, the Galaxy bottle ends 54.5% of the way down.
    expect(picture.y + picture.height * 0.545).toBeLessThanOrEqual(title.y);
  });
}

test("reduced motion shows a still picture and never downloads the video", async ({ page }) => {
  const videos: string[] = [];
  page.on("request", (request) => request.url().endsWith(".mp4") && videos.push(request.url()));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForTimeout(1500);
  const picture = page.locator("[data-hero] img");
  await expect(picture).toBeVisible();
  expect(await picture.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(
    0,
  );
  expect(videos).toEqual([]);
});

test("the drop video is downloaded only when it is reached, and can be paused", async ({
  page,
}) => {
  const videos: string[] = [];
  page.on(
    "request",
    (request) => request.url().includes("falling-drop-") && videos.push(request.url()),
  );
  await page.goto("/?quality=static");
  await expect(page.getByRole("button", { name: "Pause video" })).toBeVisible();
  expect(videos.filter((url) => url.endsWith(".mp4"))).toEqual([]);

  const section = page.locator("section", {
    has: page.getByRole("heading", { name: "One drop, on warm skin" }),
  });
  await section.scrollIntoViewIfNeeded();
  await pauseByKeyboard(section.getByRole("button", { name: "Pause video" }));
  await expect(section.getByRole("button", { name: "Play video" })).toBeInViewport({ ratio: 1 });
});

test("a scent family opens the shop with that family chosen", async ({ page }) => {
  await page.goto("/?quality=static");
  await page.getByRole("link", { name: /^Oud Smoke/ }).click();
  await expect(page).toHaveURL("/shop?family=oud");
  await expect(page.getByRole("heading", { name: "Night Oud" })).toBeVisible();
});

test("the video on the how to use page can be paused", async ({ page }) => {
  await page.goto("/how-to-use");
  await pauseByKeyboard(page.getByRole("button", { name: "Pause video" }));
  await expect(page.getByRole("button", { name: "Play video" })).toBeVisible();
});
