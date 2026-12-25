import { localProductRepository } from "./local-product-repository";
import type { ProductRepository } from "./types";

// The one place to switch to Shopify or our own API.
export const productRepository: ProductRepository = localProductRepository;
