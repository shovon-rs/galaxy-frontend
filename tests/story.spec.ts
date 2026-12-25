import { expect, test, type Page } from "@playwright/test";

const stage = (page: Page) => page.locator("div[data-stage]");

/** Records whether the 3D code was downloaded. */
function watchFor3d(page: Page) {
  const seen = { loaded: false };
  page.on("response", async (response) => {
    if (response.request().resourceType() !== "script") return;
    const code = await response.text().catch(() => "");
    if (code.includes("WEBGL_lose_context") && code.includes("gl_FragColor")) seen.loaded = true;
  });
  return seen;
}

async function scrollStoryTo(page: Page, share: number) {
  await stage(page).evaluate((element, to) => {
    const story = element as HTMLElement;
    const distance = story.offsetTop + story.offsetHeight - innerHeight;
    scrollTo({ top: distance * to, behavior: "instant" });
  }, share);
  await page.waitForTimeout(1200);
}

test("the drop falls and fills the bottle while scrolling", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));

  const code = watchFor3d(page);
  await page.goto("/?quality=medium");
  await expect(stage(page)).toHaveAttribute("data-stage", "ready", { timeout: 20_000 });
  expect(code.loaded).toBe(true);

  // Count amber pixels in the bottle: none before the drop lands, many when full.
  const amber = async () => {
    const box = await page.locator('[data-still="bottle"]').boundingBox();
    if (!box) throw new Error("The bottle has no position");
    const image = await page.screenshot({ clip: box });
    return page.evaluate(async (data) => {
      const bytes = Uint8Array.from(atob(data), (letter) => letter.charCodeAt(0));
      const bitmap = await createImageBitmap(new Blob([bytes], { type: "image/png" }));
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
      const context = canvas.getContext("2d")!;
      context.drawImage(bitmap, 0, 0);
      const { data: pixels } = context.getImageData(0, 0, bitmap.width, bitmap.height);
      let count = 0;
      for (let i = 0; i < pixels.length; i += 4) if (pixels[i] - pixels[i + 2] > 90) count++;
      return count / (pixels.length / 4);
    }, image.toString("base64"));
  };

  await scrollStoryTo(page, 0.48);
  const landed = await amber();
  await scrollStoryTo(page, 1);
  const full = await amber();
  // The oil covers about 29% of this area; its dark edges and highlights are not counted.
  expect(full).toBeGreaterThan(0.15);
  expect(full).toBeGreaterThan(landed * 2);
  expect(errors).toEqual([]);
});

test("reduced motion shows still images and never downloads the 3D", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const code = watchFor3d(page);
  await page.goto("/?quality=high");
  await page.waitForTimeout(3000);

  await expect(stage(page)).toHaveAttribute("data-stage", "still");
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(code.loaded).toBe(false);

  const bottle = page.locator('[data-still="bottle"] img');
  await bottle.scrollIntoViewIfNeeded();
  await expect(bottle).toBeVisible();
  await expect
    .poll(() => bottle.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
});

test("still images return if the graphics chip drops the scene", async ({ page }) => {
  await page.goto("/?quality=medium");
  await expect(stage(page)).toHaveAttribute("data-stage", "ready", { timeout: 20_000 });
  await page.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
    canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
  });
  await expect(stage(page)).toHaveAttribute("data-stage", "still");
  await expect(page.locator('[data-still="drop"]')).toHaveCSS("opacity", "1");
});

test("leaving the homepage frees the 3D, and coming back restores it", async ({ page }) => {
  await page.goto("/?quality=medium");
  await expect(stage(page)).toHaveAttribute("data-stage", "ready", { timeout: 20_000 });
  await page.getByRole("link", { name: "Shop the oils" }).click();
  await expect(page).toHaveURL("/shop");
  await expect(page.locator("canvas")).toHaveCount(0);

  await page.goBack();
  await expect(stage(page)).toHaveAttribute("data-stage", "ready", { timeout: 20_000 });
  await expect(page.locator("canvas")).toHaveCount(1);
});
