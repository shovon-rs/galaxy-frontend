import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./test";

const pages = [
  "/",
  "/shop",
  "/shop/smoked-rose",
  "/cart",
  "/checkout",
  "/scent-finder",
  "/about",
  "/how-to-use",
  "/delivery-returns",
  "/faq",
  "/contact",
  "/wholesale",
  "/legal/privacy",
  "/legal/terms",
  "/legal/trademarks",
  "/styleguide",
  "/no-such-page",
];

for (const path of pages) {
  test(`${path} is accessible, fits the screen and has no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      const expected404 = path === "/no-such-page" && message.text().includes("404");
      if (message.type() === "error" && !expected404) errors.push(message.text());
    });

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
    expect(errors).toEqual([]);
  });
}

test("unknown addresses return a real 404 on the first visit", async ({ request }) => {
  // A new address every time: a repeated one could be answered correctly from the cache.
  const unique = Date.now().toString(36) + Math.random().toString(36).slice(2);
  for (const path of [`/${unique}`, `/${unique}/deep/page`]) {
    const response = await request.get(path);
    expect(response.status()).toBe(404);
    expect(await response.text()).toContain("We could not find that page");
  }
});

test("Arabic text uses the Arabic font", async ({ page }) => {
  await page.goto("/styleguide");
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() =>
    [...document.fonts].some((f) => f.family.includes("Arabic") && f.status === "loaded"),
  );
  expect(loaded).toBe(true);
  const family = await page
    .locator("p[lang=ar]")
    .evaluate((element) => getComputedStyle(element).fontFamily);
  expect(family).toMatch(/^"?IBM Plex Sans Arabic/);
});

test("security headers are sent", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("the shop is one tap from the first screen", async ({ page }) => {
  await page.goto("/");
  const shop = page.getByRole("link", { name: "Shop the oils" }).first();
  await expect(shop).toBeInViewport({ ratio: 1 });
  await shop.click();
  await expect(page).toHaveURL("/shop");
});

test("the header shows a saved cart", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "galaxy-cart",
      JSON.stringify({ state: { items: [{ variantId: "a", quantity: 2 }] }, version: 1 }),
    ),
  );
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Cart, 2 items" })).toBeVisible();
});

test("the phone menu opens, closes with Escape and navigates", async ({ page, isMobile }) => {
  test.skip(
    !isMobile || page.viewportSize()!.width >= 768,
    "The menu button only exists on phones",
  );
  await page.goto("/");
  const menu = page.getByRole("dialog", { name: "Menu" });
  const open = page.getByRole("button", { name: "Menu" });

  await open.click();
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(open).toBeFocused();

  await open.click();
  await menu.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL("/contact");
  await expect(menu).toBeHidden();

  // The menu marks the open page, and its buttons lead to a filtered shop.
  await open.click();
  await expect(menu.getByRole("link", { name: "Contact" })).toHaveAttribute("aria-current", "page");
  await expect(menu.getByRole("link")).toHaveCount(11);
  await menu.getByRole("link", { name: "For women" }).click();
  await expect(page).toHaveURL("/shop?for=women");
  await expect(menu).toBeHidden();
});
