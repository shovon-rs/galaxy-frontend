import { expect, test } from "./test";

test("the cart suggests only oils that are not in it", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "galaxy-cart",
      JSON.stringify({ state: { items: [{ variantId: "gp-0001-6ml", quantity: 1 }] }, version: 1 }),
    ),
  );
  await page.goto("/cart");
  await expect(page.getByRole("heading", { level: 2, name: "Smoked Rose" })).toBeVisible();
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(4);
  await expect(cards.filter({ hasText: "Smoked Rose" })).toHaveCount(0);

  // Adding a suggestion puts it in the cart, and its card stays in place.
  const name = await cards.first().getByRole("heading").innerText();
  await cards.first().getByRole("button").click();
  await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  await expect(cards).toHaveCount(4);
});

test("questions are grouped, and the first answer is open", async ({ page }) => {
  await page.goto("/faq");
  for (const topic of ["About perfume oil", "Choosing a scent", "Ordering and delivery"]) {
    await expect(page.getByRole("heading", { level: 2, name: topic })).toBeVisible();
  }
  await expect(page.locator("details")).toHaveCount(10);
  await expect(page.locator("details[open]")).toHaveCount(1);
  await page.getByText("How do I pay?").click();
  await expect(page.locator("details[open]")).toContainText("How do I pay?");
});

test("the wholesale page explains the steps and shows oils", async ({ page }) => {
  await page.goto("/wholesale");
  await expect(page.getByRole("heading", { name: "How wholesale works" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "A person replies" })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(4);
});

test("the contact page leads to quick answers", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("main").getByRole("link", { name: "Delivery and returns" }).click();
  await expect(page).toHaveURL(/\/delivery-returns$/);
});

test("the about page leads to wholesale", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("link", { name: "Ask about wholesale" }).click();
  await expect(page).toHaveURL(/\/wholesale$/);
});

test("a header picture stays below the menu", async ({ page }) => {
  for (const path of ["/shop", "/contact", "/faq", "/wholesale"]) {
    await page.goto(path);
    const menu = await page.getByRole("banner").first().boundingBox();
    const picture = await page.locator("main header img").first().boundingBox();
    expect(picture!.y, path).toBeGreaterThanOrEqual(menu!.y + menu!.height - 10);
  }
});
