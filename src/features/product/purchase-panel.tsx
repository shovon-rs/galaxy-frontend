"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/button";
import { OptionGroup } from "@/components/option-group";
import { QuantityControl } from "@/components/quantity-control";
import type { ProductVariant } from "@/data/schemas/product";
import { MAX_QUANTITY, useCart } from "@/features/cart";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/money";

type PurchasePanelProps = {
  variants: ProductVariant[];
  /** Product details, placed between the choices and the phone's bottom bar. */
  children: ReactNode;
};

export function PurchasePanel({ variants, children }: PurchasePanelProps) {
  const t = useTranslations("Product");
  const locale = useLocale();
  const add = useCart((state) => state.add);
  const items = useCart((state) => state.items);

  const firstAvailable = variants.find((variant) => variant.available);
  const [selectedId, setSelectedId] = useState((firstAvailable ?? variants[0]).id);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState<"added" | "limit">();

  const selected = variants.find((variant) => variant.id === selectedId) ?? variants[0];
  const price = formatPrice(selected.priceMinor * quantity, locale);

  const addToCart = () => {
    const inCart = items.find((item) => item.variantId === selected.id)?.quantity ?? 0;
    add(selected.id, quantity);
    setMessage(inCart + quantity > MAX_QUANTITY ? "limit" : "added");
  };

  const button = selected.available ? (
    <Button
      onClick={addToCart}
      className="flex-1 wide:min-w-56 wide:flex-none flat:min-w-0 flat:flex-1"
    >
      {t("add")}
    </Button>
  ) : (
    <Button disabled className="flex-1 wide:min-w-56 wide:flex-none flat:min-w-0 flat:flex-1">
      {t("outOfStock")}
    </Button>
  );

  const status = message && (
    <>
      <span className={message === "added" ? "text-success" : undefined}>
        {message === "added" ? t("added") : t("cartLimit", { max: MAX_QUANTITY })}
      </span>{" "}
      <Link href="/cart" className="font-medium text-gold underline underline-offset-4">
        {t("viewCart")}
      </Link>
    </>
  );

  return (
    <>
      <div className="mt-8 space-y-6">
        <OptionGroup
          legend={t("size")}
          name="size"
          defaultValue={selected.id}
          onChange={(id) => {
            setSelectedId(id);
            setMessage(undefined);
          }}
          options={variants.map((variant) => ({
            value: variant.id,
            label: t("sizeMl", { size: variant.sizeMl }),
            detail: formatPrice(variant.priceMinor, locale),
            unavailable: !variant.available,
          }))}
        />
        {selected.available && (
          <div className="flex items-center justify-between gap-4">
            <span aria-hidden="true" className="text-small text-muted">
              {t("quantity")}
            </span>
            <QuantityControl
              value={quantity}
              max={MAX_QUANTITY}
              labels={{ group: t("quantity"), less: t("less"), more: t("more") }}
              onChange={(next) => {
                setQuantity(next);
                setMessage(undefined);
              }}
            />
          </div>
        )}
      </div>

      <div className="mt-8 hidden border-t border-line pt-6 wide:block">
        <div className="flex items-center justify-between gap-6">
          <p className="text-title-2 tabular-nums">{price}</p>
          {button}
        </div>
        <p role="status" className="text-small not-empty:mt-4">
          {status}
        </p>
      </div>

      {children}

      {/* On phones the button stays at the bottom of the screen while the oil is in view. */}
      <div className="sticky bottom-0 z-10 -mx-5 mt-10 border-t border-line bg-canvas/85 px-5 pt-3 backdrop-blur-xl pb-[max(0.75rem,env(safe-area-inset-bottom))] md:-mx-8 md:px-8 wide:hidden">
        <p role="status" className="text-small not-empty:pb-2">
          {status}
        </p>
        <div className="flex items-center justify-between gap-5">
          <p className="shrink-0 tabular-nums">
            <span className="block text-small text-muted">
              {t("sizeMl", { size: selected.sizeMl })}
              {quantity > 1 && ` × ${quantity}`}
            </span>
            {price}
          </p>
          {button}
        </div>
      </div>
    </>
  );
}
