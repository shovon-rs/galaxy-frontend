import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "./test";

test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: "reduce" }));

const saveCart = (page: Page, items: { variantId: string; quantity: number }[]) =>
  page.addInitScript(
    (saved) => {
      if (!localStorage.getItem("galaxy-cart")) localStorage.setItem("galaxy-cart", saved);
    },
    JSON.stringify({ state: { items }, version: 1 }),
  );

const expectAccessible = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
};

test("a shopper can find an oil, add it, open the cart and prepare an order", async ({ page }) => {
  await page.goto("/shop");
  await page.getByRole("searchbox").fill("smoked rose");
  await page
    .getByRole("link", { name: /Smoked Rose/ })
    .first()
    .click();
  await expect(page).toHaveURL("/shop/smoked-rose");

  await page.locator("label", { hasText: "6 ml" }).click();
  await expect(page.getByRole("radio", { name: "6 ml" })).toBeChecked();
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await page.getByRole("link", { name: "Cart, 1 item" }).click();

  const drawer = page.getByRole("dialog", { name: "Your cart" });
  await expect(drawer.getByRole("link", { name: "Smoked Rose" })).toBeVisible();
  await expect(page).toHaveURL("/shop/smoked-rose");
  await expectAccessible(page);
  await drawer.getByRole("button", { name: "One more" }).click();
  await expect(drawer.locator("[data-total]")).toHaveText(/190/);
  await drawer.getByRole("link", { name: "Continue to checkout" }).click();
  await expect(page).toHaveURL("/checkout");
  await expect(drawer).toBeHidden();

  // Sending an empty form explains the problem and moves to the first field.
  await page.getByRole("button", { name: "Prepare my order" }).click();
  await expect(page.getByLabel("Full name")).toBeFocused();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expectAccessible(page);

  await page.getByLabel("Full name").fill("Test Shopper");
  await page.getByLabel("Phone number").fill("+971 50 000 0000");
  await page.getByLabel("Country").fill("UAE");
  await page.getByLabel("City").fill("Dubai");
  await page.getByLabel("Address", { exact: true }).fill("1 Example Street");
  await page.getByRole("button", { name: "Prepare my order" }).click();

  await expect(page.getByRole("heading", { name: "Your order is ready to send" })).toBeFocused();
  await expect(page.getByLabel("Your message")).toContainText("2 x Smoked Rose, 6 ml");
  await expectAccessible(page);

  await page.getByRole("button", { name: "Change details" }).click();
  await expect(page.getByLabel("City")).toHaveValue("Dubai");
  await page.getByRole("button", { name: "Prepare my order" }).click();
  await page.getByRole("button", { name: /clear my cart/ }).click();
  await expect(page.getByRole("main").getByText("Your cart is empty.")).toBeVisible();
});

test("the cart drawer closes with Escape and returns to the cart link", async ({ page }) => {
  await saveCart(page, [{ variantId: "gp-0001-6ml", quantity: 1 }]);
  await page.goto("/shop");
  const link = page.getByRole("link", { name: "Cart, 1 item" });
  await link.click();
  const drawer = page.getByRole("dialog", { name: "Your cart" });
  await expect(drawer).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(link).toBeFocused();
});

test("items that are gone are shown but not counted", async ({ page }) => {
  await saveCart(page, [
    { variantId: "gp-0001-6ml", quantity: 1 },
    { variantId: "removed", quantity: 3 },
  ]);
  await page.goto("/cart");
  await expect(page.getByText("This item is no longer available.")).toBeVisible();
  await expect(page.locator("[data-total]")).toHaveText(/95/);
});

test("shop filters are kept in the address", async ({ page }) => {
  await page.goto("/shop?family=oud");
  await expect(page.getByRole("link", { name: /Night Oud/ }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Smoked Rose/ })).toHaveCount(0);

  // The families are buttons, and the arrow keys move between them.
  await expect(page.getByRole("radio", { name: "Oud" })).toBeChecked();
  await page.locator("label", { hasText: /^Floral$/ }).click();
  await expect(page).toHaveURL("/shop?family=floral");
  await expect(page.getByRole("link", { name: /Smoked Rose/ }).first()).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByRole("radio", { name: "All" })).toBeChecked();
});

test("a field label moves out of the way of typed text", async ({ page }) => {
  await page.goto("/contact");
  const field = page.getByLabel("Full name");
  const label = page.locator("label", { hasText: "Full name" });
  const before = (await label.boundingBox())!.y - (await field.boundingBox())!.y;
  await field.fill("Test Shopper");
  await page.getByLabel("Your message").focus();
  const after = (await label.boundingBox())!.y - (await field.boundingBox())!.y;
  expect(after).toBeLessThan(before);
});

test("the scent finder suggests oils and can start again", async ({ page }) => {
  await page.goto("/scent-finder");
  for (const answer of ["Evening", "Deep and smoky", "Strong", "Men"])
    await page.getByRole("button", { name: answer, exact: true }).click();
  await expect(page.getByRole("heading", { name: "Your scents" })).toBeFocused();
  await expect(page.getByRole("link", { name: /Night Oud/ }).first()).toBeVisible();
  await expectAccessible(page);
  await page.getByRole("button", { name: "Start again" }).click();
  await expect(page.getByRole("heading", { name: "When will you wear it?" })).toBeVisible();
});

for (const path of ["/contact", "/wholesale"]) {
  test(`${path} prepares a message`, async ({ page }) => {
    await page.goto(path);
    await page.getByLabel("Full name").fill("Test Shopper");
    await page.getByLabel("Your message").fill("Which oil is the lightest?");
    await page.getByRole("button", { name: "Prepare my message" }).click();
    await expect(page.locator("pre")).toContainText("Which oil is the lightest?");
  });
}

test("a product card adds the size it shows and stays on the page", async ({ page }) => {
  await page.goto("/shop");
  const card = page.getByRole("article").filter({ hasText: "Smoked Rose" });
  const size = await card.getByText(/^\d+ ml$/).innerText();
  await card.getByRole("button", { name: /^Add to cart/ }).click();
  await expect(card.getByRole("status")).toHaveText(`Added to your cart. Smoked Rose, ${size}`);
  await expect(page).toHaveURL("/shop");
  await expect(card.getByRole("button", { name: /^Add to cart/ })).toBeVisible();

  await page.getByRole("link", { name: /^Cart, 1 item/ }).click();
  const drawer = page.getByRole("dialog", { name: "Cart" });
  await expect(drawer.getByRole("link", { name: "Smoked Rose" })).toBeVisible();
  await expect(drawer.getByText(size, { exact: true })).toBeVisible();
  await drawer.getByRole("button", { name: "Close" }).click();

  await card.getByRole("link", { name: /^Learn more/ }).click();
  await expect(page).toHaveURL("/shop/smoked-rose");
});

test("oils show on the first screen, and the scent families stay in reach", async ({ page }) => {
  await page.goto("/shop");
  await expect(page.getByRole("article").first()).toBeInViewport({ ratio: 0.25 });

  await page.getByRole("article").nth(6).scrollIntoViewIfNeeded();
  const family = page.locator("label", { hasText: /^Floral$/ });
  await expect(family).toBeInViewport({ ratio: 1 });
  await family.click();
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("article").first().getByRole("heading")).toBeInViewport({ ratio: 1 });
});

test("phones open the other filters with a button", async ({ page, isMobile }) => {
  await page.goto("/shop");
  const menu = page.getByLabel("Good for");
  if (isMobile) {
    await expect(menu).toBeHidden();
    await page.getByRole("button", { name: "Filters" }).click();
  }
  await menu.selectOption({ label: "Winter" });
  await expect(page).toHaveURL("/shop?mood=winter");
  await expectAccessible(page);
});
