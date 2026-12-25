import { expect, test } from "./test";

test("the 3D bottle opens on request, responds and returns to the photo", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));

  await page.goto("/shop/smoked-rose?quality=medium");
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("button", { name: "View in 3D" }).click();
  const viewer = page.locator("[data-viewer]");
  await expect(viewer).toHaveAttribute("data-viewer", "ready", { timeout: 20_000 });

  // The arrow keys and dragging both tilt it.
  const tilt = page.getByRole("slider", { name: "Tilt" });
  await expect(tilt).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(tilt).toHaveValue("1");
  const box = (await page.locator("canvas").boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height / 2, { steps: 5 });
  await page.mouse.up();
  await expect.poll(async () => Number(await tilt.inputValue())).toBeGreaterThan(5);

  await page.getByRole("button", { name: "Lift cap" }).click();
  await expect(page.getByRole("button", { name: "Close cap" })).toBeVisible();
  await page.getByRole("button", { name: "Photo" }).click();
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "View in 3D" })).toBeFocused();
  expect(errors).toEqual([]);
});

test("the photo stays when 3D cannot run", async ({ page }) => {
  await page.goto("/shop/smoked-rose?quality=static");
  await page.getByRole("button", { name: "View in 3D" }).click();
  await expect(page.getByText("The 3D view cannot run on this device.")).toBeVisible();
  await expect(page.getByRole("img", { name: /bottle/i }).first()).toBeVisible();
});

test("leaving the product page frees the 3D bottle", async ({ page }) => {
  await page.goto("/shop/smoked-rose?quality=medium");
  await page.getByRole("button", { name: "View in 3D" }).click();
  await expect(page.locator("canvas")).toHaveCount(1);
  await page.getByRole("link", { name: "All oils" }).click();
  await expect(page).toHaveURL("/shop");
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("checkout shows only the logo in the header", async ({ page }) => {
  await page.goto("/checkout");
  const header = page.getByRole("banner");
  await expect(header.getByRole("link")).toHaveCount(1);
  await page.goto("/cart");
  expect(await header.getByRole("link").count()).toBeGreaterThan(1);
});
