import { expect, test } from "./test";

test("every section of the homepage comes in as it is reached, and stays", async ({ page }) => {
  await page.goto("/?quality=static");
  const waiting = page.locator("[data-waiting]");
  await expect(waiting.first()).toBeAttached();
  // Every section apart from the opening screen and the 3D story has moving parts.
  const still = await page.evaluate(() =>
    [...document.querySelectorAll("main > section")]
      .slice(1)
      .filter((section) => !section.querySelector("[data-enter]"))
      .map((section) => section.querySelector("h2")?.textContent),
  );
  expect(still).toEqual([]);

  // Rows that slide sideways may keep parts back until they are swiped into view.
  for (const heading of await page.locator("main > section h2").all()) {
    await heading.evaluate((element) => element.scrollIntoView({ block: "center" }));
    await expect(heading).not.toHaveAttribute("data-waiting");
    await expect(heading).toHaveCSS("opacity", "1");
  }
});

test("a keyboard user never lands on a hidden part", async ({ page }) => {
  await page.goto("/?quality=static");
  // Only the homepage section has this link, and the locator must work inside a hidden part.
  const link = page.getByRole("link", { name: "Ask about wholesale" });
  await expect(page.locator("[data-waiting]", { has: link })).toHaveCount(1);
  await link.focus();
  await expect(page.locator("[data-waiting]", { has: link })).toHaveCount(0);
});

test("reduced motion shows the whole homepage at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?quality=static");
  await page.waitForTimeout(500);
  await expect(page.locator("[data-waiting]")).toHaveCount(0);
});

test("buttons fade in without moving, so a quick press never misses", async ({ page }) => {
  await page.goto("/?quality=static");
  // A link that covers its whole card, such as a category, is large enough to move.
  const moving = await page.evaluate(() =>
    [...document.querySelectorAll('[data-enter]:not([data-enter="fade"])')]
      .flatMap((part) => [...part.querySelectorAll("button, a.rounded-full")])
      .map((button) => button.textContent),
  );
  expect(moving).toEqual([]);
});
