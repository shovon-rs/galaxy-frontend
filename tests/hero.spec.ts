import { expect, test } from "./test";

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

  await page.getByRole("button", { name: "Pause video" }).click();
  await expect(page.getByRole("button", { name: "Play video" })).toBeVisible();
  expect(await isPaused()).toBe(true);
});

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
  await section.getByRole("button", { name: "Pause video" }).click();
  await expect(section.getByRole("button", { name: "Play video" })).toBeInViewport({ ratio: 1 });
});

test("a scent family opens the shop with that family chosen", async ({ page }) => {
  await page.goto("/?quality=static");
  await page.getByRole("link", { name: /^Oud/ }).click();
  await expect(page).toHaveURL("/shop?family=oud");
  await expect(page.getByRole("heading", { name: "Night Oud" })).toBeVisible();
});

test("the video on the how to use page can be paused", async ({ page }) => {
  await page.goto("/how-to-use");
  await page.getByRole("button", { name: "Pause video" }).click();
  await expect(page.getByRole("button", { name: "Play video" })).toBeVisible();
});
