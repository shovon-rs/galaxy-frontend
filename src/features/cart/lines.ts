import type { ProductSummary, ProductVariant } from "@/data/schemas/product";
import type { CartItem } from "./store";

export type CartLine = CartItem & {
  /** Missing when the oil or size no longer exists or is out of stock. */
  product?: ProductSummary;
  variant?: ProductVariant;
};

/** Joins the saved cart with current product data. Prices are never read from the cart. */
export function resolveCart(items: CartItem[], products: ProductSummary[]) {
  const lines: CartLine[] = items.map((item) => {
    for (const product of products) {
      const variant = product.variants.find(({ id }) => id === item.variantId);
      if (variant) return variant.available ? { ...item, product, variant } : { ...item, product };
    }
    return item;
  });
  const totalMinor = lines.reduce(
    (total, { variant, quantity }) => total + (variant?.priceMinor ?? 0) * quantity,
    0,
  );
  return { lines, totalMinor };
}
