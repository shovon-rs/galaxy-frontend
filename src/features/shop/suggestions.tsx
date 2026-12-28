"use client";

import { useState } from "react";
import type { ProductSummary } from "@/data/schemas/product";
import { useCart } from "@/features/cart";
import { useInBrowser } from "@/lib/use-in-browser";
import { ProductRow } from "./product-row";
import { Entrances } from "@/motion/entrances";

type SuggestionsProps = { title: string; products: ProductSummary[] };

function Row({ title, products }: SuggestionsProps) {
  // Chosen once, so a card does not disappear under the pointer when its oil is added.
  const [chosen] = useState(() => {
    const inCart = new Set(useCart.getState().items.map((item) => item.variantId));
    return products
      .filter((product) => !product.variants.some((variant) => inCart.has(variant.id)))
      .slice(0, 4);
  });
  return (
    <>
      <ProductRow title={title} products={chosen} />
      <Entrances />
    </>
  );
}

/** Up to four oils that are not in the cart yet. */
export function Suggestions(props: SuggestionsProps) {
  // The cart is known only in the browser.
  return useInBrowser() ? <Row {...props} /> : null;
}
