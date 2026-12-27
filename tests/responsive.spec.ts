import { expect, test } from "./test";

const sizes = {
  "small phone": [320, 568],
  phone: [360, 740],
  "large phone": [430, 932],
  "phone on its side": [844, 390],
  tablet: [768, 1024],
  "large tablet": [834, 1194],
  "tablet on its side": [1024, 768],
  "large tablet on its side": [1366, 1024],
} as const;

const pages = [
  "/",
  "/shop",
  "/shop/smoked-rose",
  "/cart",
  "/checkout",
  "/scent-finder",
  "/faq",
  "/delivery-returns",
  "/wholesale",
];

test("a phone on its side shows the first actions without scrolling", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Phones only");
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/?quality=static");
  await expect(page.getByRole("link", { name: "Shop the oils" }).first()).toBeInViewport({
    ratio: 1,
  });
});

for (const [name, [width, height]] of Object.entries(sizes)) {
  test(`every page fits a ${name}`, async ({ page, isMobile }) => {
    test.skip(!isMobile, "One run with touch is enough");
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(() =>
      localStorage.setItem(
        "galaxy-cart",
        JSON.stringify({
          state: { items: [{ variantId: "gp-0001-6ml", quantity: 2 }] },
          version: 1,
        }),
      ),
    );

    for (const path of pages) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const problems = await page.evaluate(() => {
        const found: string[] = [];
        const screen = document.documentElement.clientWidth;
        if (document.documentElement.scrollWidth > screen) found.push("the page scrolls sideways");
        // A row that slides sideways may be longer than the screen, if the row itself fits.
        const slides = (element: HTMLElement) => {
          for (let row = element.parentElement; row; row = row.parentElement) {
            const box = row.getBoundingClientRect();
            const canSlide = /auto|scroll/.test(getComputedStyle(row).overflowX);
            if (canSlide && box.left >= -1 && box.right <= screen + 1) return true;
          }
          return false;
        };
        for (const element of document.querySelectorAll<HTMLElement>(
          "main *, header *, footer *",
        )) {
          // These pictures have empty or faded margins that may pass the edge.
          const ignored = ".sr-only, dialog, svg, [data-still], [data-bleed]";
          if (!element.checkVisibility() || element.closest(ignored)) continue;
          const box = element.getBoundingClientRect();
          if (box.width && (box.right > screen + 1 || box.left < -1) && !slides(element))
            found.push(`off the screen: ${element.outerHTML.slice(0, 90)}`);
          // Links inside a sentence or a card title are exempt, as in WCAG 2.2.
          const isControl = element.matches(
            "button, input:not([type=radio]), select, textarea, nav a",
          );
          if (isControl && box.height < 43.5)
            found.push(`hard to tap: ${element.outerHTML.slice(0, 90)}`);
        }
        return found.slice(0, 5);
      });
      expect(problems, `${path} at ${width} x ${height}`).toEqual([]);
    }
  });
}

test("cart rows stay inside the page margins on a small phone", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Phones only");
  await page.setViewportSize({ width: 320, height: 568 });
  await page.addInitScript(() =>
    localStorage.setItem(
      "galaxy-cart",
      JSON.stringify({ state: { items: [{ variantId: "gp-0001-6ml", quantity: 2 }] }, version: 1 }),
    ),
  );
  await page.goto("/cart");
  for (const name of [/^Remove/, "Continue to checkout"]) {
    const target = page
      .getByRole("main")
      .getByRole(name === "Continue to checkout" ? "link" : "button", { name });
    const box = await target.first().boundingBox();
    expect(box!.x + box!.width).toBeLessThanOrEqual(300.5);
  }
});

test("scent notes are not cut off on a phone on its side", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Phones only");
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/shop/night-oud");
  const cut = await page
    .locator("dl dd")
    .evaluateAll((items) => items.filter((item) => item.scrollWidth > item.clientWidth + 1).length);
  expect(cut).toBe(0);
});
