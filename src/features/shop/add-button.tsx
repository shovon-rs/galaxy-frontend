"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/button";
import type { ProductVariant } from "@/data/schemas/product";
import { MAX_QUANTITY, useCart } from "@/features/cart";

const MESSAGE_TIME = 2500;

/** Adds one bottle of the size shown on the card. Other sizes are chosen on the oil's page. */
export function AddButton({ name, variant }: { name: string; variant: ProductVariant }) {
  const t = useTranslations("Product");
  const add = useCart((state) => state.add);
  const [result, setResult] = useState<{ full: boolean }>();

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(undefined), MESSAGE_TIME);
    return () => clearTimeout(timer);
  }, [result]);

  const addToCart = () => {
    const { items } = useCart.getState();
    const inCart = items.find((item) => item.variantId === variant.id)?.quantity ?? 0;
    add(variant.id);
    setResult({ full: inCart >= MAX_QUANTITY });
  };

  const oil = `${name}, ${t("sizeMl", { size: variant.sizeMl })}`;

  return (
    // Above the card's link, so a press here never opens the oil's page.
    <div className="relative z-10 grid">
      <Button size="small" onClick={addToCart}>
        <span>
          {result && !result.full ? t("addedShort") : t("add")}
          <span className="sr-only">: {oil}</span>
        </span>
      </Button>
      <p role="status" className={result?.full ? "mt-2 text-small" : "sr-only"}>
        {result && (result.full ? t("cartLimit", { max: MAX_QUANTITY }) : `${t("added")} ${oil}`)}
      </p>
    </div>
  );
}
