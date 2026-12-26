import { localProducts } from "../local/products";
import { productListSchema, type Product, type ProductSummary } from "../schemas/product";
import type { ProductRepository } from "./types";

// Checked once when the site is built, so an invalid product stops the build.
const products = productListSchema.parse(localProducts);

function summarise(product: Product): ProductSummary {
  const { id, code, slug, name, family, audience, moods, notes, strength } = product;
  const { variants, images, featured, arrival, isPlaceholder } = product;
  return {
    ...{ id, code, slug, name, family, audience, moods, notes, strength },
    ...{ variants, images, featured, arrival, isPlaceholder },
  };
}

export const localProductRepository: ProductRepository = {
  async listSummaries() {
    return products.map(summarise);
  },
  async getBySlug(slug) {
    return products.find((product) => product.slug === slug) ?? null;
  },
};
