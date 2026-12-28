import { expect, test } from "./test";

test("every section of the homepage comes in as it is reached, and stays", async ({ page }) => {
  // Scrolls through a whole page, which takes a while on a busy computer.
  test.slow();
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

const pages = [
  "/",
  "/shop",
  "/shop/night-oud",
  "/cart",
  "/scent-finder",
  "/about",
  "/how-to-use",
  "/faq",
  "/delivery-returns",
  "/contact",
  "/wholesale",
  "/legal/privacy",
];

for (const path of pages) {
  test(`${path} shows every part once it is reached`, async ({ page }) => {
    test.slow();
    await page.goto(`${path}?quality=static`);
    await expect(page.locator("[data-waiting]").first()).toBeAttached();
    // Buttons fade in without moving, so a quick press never misses.
    // A link that covers its whole card, such as a category, is large enough to move.
    const moving = await page.evaluate(() =>
      [...document.querySelectorAll('[data-enter]:not([data-enter="fade"])')]
        .flatMap((part) => [...part.querySelectorAll("button, input, summary, a.rounded-full")])
        .map((button) => button.textContent),
    );
    expect(moving).toEqual([]);

    for (const part of await page.locator("[data-enter]:visible").all()) {
      await part.evaluate((element) =>
        element.scrollIntoView({ block: "center", inline: "center", behavior: "instant" }),
      );
      await expect(part).not.toHaveAttribute("data-waiting");
    }
    await expect(page.locator("[data-waiting]:visible")).toHaveCount(0);
  });

  test(`${path} is complete at once with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`${path}?quality=static`);
    await page.waitForTimeout(500);
    await expect(page.locator("[data-waiting]")).toHaveCount(0);
  });
}

test("each scent finder question comes in without moving its answers", async ({ page }) => {
  await page.goto("/scent-finder");
  const heading = page.getByRole("heading", { level: 2 }).first();
  const first = await heading.textContent();
  await page.locator("main li button, main li label").first().click();
  await expect(heading).not.toHaveText(first ?? "");
  await expect(heading).toBeFocused();
  await expect(heading).toHaveCSS("opacity", "1");
});
