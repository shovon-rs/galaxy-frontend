import { expect, it } from "vitest";
import { contact } from "@/config/contact";
import { draftPages, site } from "@/config/site";
import { reviews } from "@/data/local/reviews";
import { productRepository } from "@/data/repositories";

// Run with "npm run check:launch". It fails until everything the client must provide is in place.
const check = process.env.CHECK_LAUNCH ? it : it.skip;

check("every product is real", async () => {
  const products = await productRepository.listSummaries();
  expect(products.filter((product) => product.isPlaceholder).map(({ name }) => name)).toEqual([]);
});

check("every product lists its ingredients", async () => {
  const missing: string[] = [];
  for (const { slug, name } of await productRepository.listSummaries()) {
    if (!(await productRepository.getBySlug(slug))?.ingredients) missing.push(name);
  }
  expect(missing).toEqual([]);
});

check("every review is real", () => {
  expect(reviews.filter((review) => review.isPlaceholder)).toEqual([]);
});

check("customers can send an order", () => {
  expect(contact.whatsapp || contact.email).toBeTruthy();
});

check("no page is still a draft", () => expect(draftPages).toEqual([]));

check("the public address is set", () => expect(site.url).toMatch(/^https:\/\//));
