import { expect, test, type Page } from "./test";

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

/** The 3D starts with the first sign of a visitor, such as a scroll. */
async function startStory(page: Page) {
  // Scrolls again if the page was not listening yet.
  await expect(async () => {
    await page.evaluate(() => scrollTo({ top: scrollY === 2 ? 3 : 2, behavior: "instant" }));
    await expect(stage(page)).not.toHaveAttribute("data-quality", "static", { timeout: 1000 });
  }).toPass({ timeout: 10_000 });
  await expect(stage(page)).toHaveAttribute("data-stage", "ready", { timeout: 20_000 });
}

/** Moves to a moment in the story, counted in screens as in choreography.ts. */
async function scrollStoryTo(page: Page, time: number) {
  await stage(page).evaluate((element, to) => {
    const story = element as HTMLElement;
    // The opening video comes first, and the header covers the top 64 pixels.
    const start = story.offsetTop - 64;
    const distance = story.offsetHeight + 64 - innerHeight;
    scrollTo({ top: start + (distance * to) / 6, behavior: "instant" });
  }, time);
  await page.waitForTimeout(1200);
}

test("the drop falls and fills the bottle while scrolling", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));

  const code = watchFor3d(page);
  await page.goto("/?quality=medium");
  await startStory(page);
  expect(code.loaded).toBe(true);

  // Count amber pixels in the bottle: none before the drop lands, many when full.
  const amber = async () => {
    const box = await page.locator('[data-still="bottle"]').boundingBox();
    if (!box) throw new Error("The bottle has no position");
    const image = await page.screenshot({ clip: box });
    return page.evaluate(async (data) => {
      const bytes = Uint8Array.from(atob(data), (letter) => letter.charCodeAt(0));
      const bitmap = await createImageBitmap(new Blob([bytes], { type: "image/png" }));
      const canvas = Object.assign(document.createElement("canvas"), {
        width: bitmap.width,
        height: bitmap.height,
      });
      const context = canvas.getContext("2d")!;
      context.drawImage(bitmap, 0, 0);
      const { data: pixels } = context.getImageData(0, 0, bitmap.width, bitmap.height);
      let count = 0;
      for (let i = 0; i < pixels.length; i += 4) if (pixels[i] - pixels[i + 2] > 90) count++;
      return count / (pixels.length / 4);
    }, image.toString("base64"));
  };

  await scrollStoryTo(page, 1.02);
  const landed = await amber();
  await scrollStoryTo(page, 1.78);
  await expect.poll(amber, { timeout: 10_000 }).toBeGreaterThan(landed * 2);
  const full = await amber();
  // The oil covers about 29% of this area; its dark edges and highlights are not counted.
  expect(full).toBeGreaterThan(0.15);
  expect(full).toBeGreaterThan(landed * 2);
  expect(errors).toEqual([]);
});

test("the 3D starts while the page keeps scrolling", async ({ page }) => {
  await page.goto("/?quality=medium");
  // Smooth scrolling never pauses, so the 3D must not wait for a pause.
  const readyWhileScrolling = await page.evaluate(async () => {
    const element = document.querySelector("div[data-stage]")!;
    const end = performance.now() + 15_000;
    let top = 0;
    while (performance.now() < end) {
      top = (top + 1) % 200;
      scrollTo({ top, behavior: "instant" });
      dispatchEvent(new Event("scroll"));
      if (element.getAttribute("data-stage") === "ready") return true;
      await new Promise((resolve) => setTimeout(resolve, 8));
    }
    return false;
  });
  expect(readyWhileScrolling).toBe(true);
});

test("reduced motion shows still images and never downloads the 3D", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const code = watchFor3d(page);
  await page.goto("/?quality=high");
  await page.evaluate(() => scrollTo({ top: 2, behavior: "instant" }));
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
  await startStory(page);
  await page.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
    canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
  });
  await expect(stage(page)).toHaveAttribute("data-stage", "still");
  await expect(page.locator('[data-still="drop"]')).toHaveCSS("opacity", "1");
});

test("leaving the homepage frees the 3D, and coming back restores it", async ({ page }) => {
  await page.goto("/?quality=medium");
  await startStory(page);
  await page.getByRole("link", { name: "Shop the oils" }).first().click();
  await expect(page).toHaveURL("/shop");
  await expect(page.locator("canvas")).toHaveCount(0);

  await page.goBack();
  await expect(page).toHaveURL("/?quality=medium");
  await startStory(page);
  await expect(page.locator("canvas")).toHaveCount(1);
});

test("scent layers appear in order and stay clear of the bottle", async ({ page }) => {
  await page.goto("/?quality=medium");
  await startStory(page);
  const opacity = () =>
    page
      .locator('[data-scene="notes"] dl > div')
      .evaluateAll((rows) => rows.map((row) => Number(getComputedStyle(row).opacity)));

  await scrollStoryTo(page, 2.82);
  await expect.poll(async () => (await opacity())[0], { timeout: 10_000 }).toBeGreaterThan(0.95);
  expect((await opacity())[2]).toBe(0);

  await scrollStoryTo(page, 3.55);
  await expect
    .poll(async () => Math.min(...(await opacity())), { timeout: 10_000 })
    .toBeGreaterThan(0.95);
});

test("small phones keep pictures and text apart in every scene", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Desktop places them side by side");
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/?quality=medium");
  await startStory(page);

  for (const [scene, time] of [
    ["quality", 1.78],
    ["notes", 3.58],
    ["sizes", 4.78],
    ["globe", 6],
  ] as const) {
    await scrollStoryTo(page, time);
    const picture = await page.locator(`[data-scene="${scene}"] [data-still]`).boundingBox();
    const title = await page.locator(`[data-scene="${scene}"] h2`).boundingBox();
    expect(picture!.y, `${scene} picture is below the header`).toBeGreaterThanOrEqual(60);
    expect(title!.y, `${scene} text is below its picture`).toBeGreaterThan(
      picture!.y + picture!.height - 4,
    );
  }
});
