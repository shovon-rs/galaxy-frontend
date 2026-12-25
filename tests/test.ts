import { test as base } from "@playwright/test";

export { expect, type Page } from "@playwright/test";

/** Waits until the buttons on a new page respond. Some browsers report "loaded" before that. */
export const test = base.extend({
  page: async ({ page }, run) => {
    const goto = page.goto.bind(page);
    page.goto = async (...options) => {
      const response = await goto(...options);
      await page.waitForFunction(() =>
        [...document.querySelectorAll("button, form")].every((element) =>
          Object.keys(element).some((key) => key.startsWith("__reactProps")),
        ),
      );
      return response;
    };
    await run(page);
  },
});
