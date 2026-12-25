import type { Product, ProductSummary } from "../schemas/product";

export interface ProductRepository {
  listSummaries(): Promise<ProductSummary[]>;
  getBySlug(slug: string): Promise<Product | null>;
}
