import { expect, test } from "./test";

test("the homepage shows what is sold and why before the story", async ({ page }) => {
  await page.goto("/?quality=static");
  const titles = await page.locator("main h2").allTextContents();
  expect(titles.slice(0, 5)).toEqual([
    "Shop by category",
    "Top scents, back in stock",
    "Meet your new fragrance",
    "Why people and perfume businesses choose us",
    "It begins with one drop.",
  ]);
});

test("a category opens the shop with that choice made", async ({ page }) => {
  await page.goto("/?quality=static");
  await page.getByRole("link", { name: "For women" }).click();
  await expect(page).toHaveURL("/shop?for=women");
});

test("an oil that is back in stock can be added from the homepage", async ({ page }) => {
  await page.goto("/?quality=static");
  const card = page.getByRole("article").filter({ hasText: "Smoked Rose" });
  await expect(card.getByText("Back in stock")).toBeVisible();
  await card.getByRole("button", { name: /Add to cart/ }).click();
  await expect(page.getByRole("link", { name: /Cart, 1 item/ })).toBeVisible();
});

test("arrows move a row that does not fit", async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1000 });
  await page.goto("/?quality=static");
  const next = page.getByRole("button", { name: "Next: Top scents, back in stock" });
  const previous = page.getByRole("button", { name: "Previous: Top scents, back in stock" });
  await expect(previous).toHaveAttribute("aria-disabled", "true");
  await next.click();
  await expect(previous).toHaveAttribute("aria-disabled", "false");
});

test("the short films play only when they are reached", async ({ page }) => {
  const films: string[] = [];
  page.on("request", (request) => {
    if (/film-\w+\.mp4/.test(request.url())) films.push(request.url());
  });
  await page.goto("/?quality=static");
  await expect(page.getByRole("button", { name: "Pause video" })).toBeVisible();
  expect(films).toEqual([]);
  const section = page.locator("section", {
    has: page.getByRole("heading", { name: "Inside every drop" }),
  });
  await section.getByRole("link", { name: "One drop at a time" }).scrollIntoViewIfNeeded();
  // Some browsers do not report video downloads, so look at the video itself.
  const time = () =>
    section
      .locator("video")
      .first()
      .evaluate((video: HTMLVideoElement) => video.currentTime);
  await expect.poll(time, { timeout: 10_000 }).toBeGreaterThan(0);
});

test("reviews that are not real are marked as examples", async ({ page }) => {
  await page.goto("/?quality=static");
  const reviews = page.locator("figure", { has: page.locator("blockquote") });
  await expect(reviews).toHaveCount(3);
  await expect(reviews.getByText("Example", { exact: true })).toHaveCount(3);
});

test("the 3D does not cover the buttons above it", async ({ page }) => {
  await page.goto("/?quality=medium");
  const link = page.getByRole("main").getByRole("link", { name: "Ask about wholesale" });
  // Shows the buttons together with the start of the 3D, which begins with this scroll.
  await expect(async () => {
    await link.evaluate((element) =>
      scrollBy({ top: element.getBoundingClientRect().top - innerHeight / 3, behavior: "instant" }),
    );
    await expect(page.locator("div[data-stage]")).toHaveAttribute("data-stage", "ready");
  }).toPass({ timeout: 20_000 });
  // The canvas ignores the pointer, so compare where it can be seen with where the button ends.
  const { button, canvas } = await link.evaluate((element) => {
    const layer = document.querySelector("div[data-stage] > [aria-hidden]")!;
    const clip = parseFloat(/inset\((\d+)/.exec(getComputedStyle(layer).clipPath)?.[1] ?? "0");
    return {
      button: element.getBoundingClientRect().bottom,
      canvas: layer.getBoundingClientRect().top + clip,
    };
  });
  expect(canvas).toBeGreaterThanOrEqual(button);
});
