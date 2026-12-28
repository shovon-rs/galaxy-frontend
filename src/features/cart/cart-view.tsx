"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import { QuantityControl } from "@/components/quantity-control";
import type { ProductSummary } from "@/data/schemas/product";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/money";
import { resolveCart, type CartLine } from "./lines";
import { MAX_QUANTITY, useCart } from "./store";
import { useInBrowser } from "@/lib/use-in-browser";

function EmptyCart() {
  const t = useTranslations("Cart");
  return (
    <>
      <p className="text-title-2">{t("empty")}</p>
      <p className="mt-2 mb-8 text-muted">{t("emptyHint")}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <ButtonLink href="/shop">{t("shop")}</ButtonLink>
        <ButtonLink href="/scent-finder" variant="text">
          {t("finder")}
        </ButtonLink>
      </div>
    </>
  );
}

function CartRow({ line }: { line: CartLine }) {
  const t = useTranslations("Cart");
  const words = useTranslations("Product");
  const locale = useLocale();
  const setQuantity = useCart((state) => state.setQuantity);
  const remove = useCart((state) => state.remove);
  const { product, variant, variantId, quantity } = line;
  const size = variant?.sizeMl ?? 0;

  return (
    <li className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 border-t border-line py-6 min-[22.5rem]:grid-cols-[5.5rem_minmax(0,1fr)] min-[22.5rem]:gap-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8">
      {product ? (
        <Image
          src={product.images[0].src}
          alt=""
          width={1200}
          height={1500}
          sizes="7rem"
          className="h-auto w-full rounded-xl"
        />
      ) : (
        <span />
      )}
      <div>
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-title-3">
            {product ? (
              <Link
                href={`/shop/${product.slug}`}
                className="-my-2 inline-block py-2 hover:text-gold"
              >
                {product.name}
              </Link>
            ) : (
              variantId
            )}
          </h2>
          {variant && (
            <p className="shrink-0 tabular-nums">
              {formatPrice(variant.priceMinor * quantity, locale)}
            </p>
          )}
        </div>
        {variant ? (
          <p className="mt-1 mb-4 text-small text-muted">
            {words("sizeMl", { size })}
            {quantity > 1 && `, ${t("each", { price: formatPrice(variant.priceMinor, locale) })}`}
          </p>
        ) : (
          <p className="mt-1 mb-2 text-small text-error">{t("unavailable")}</p>
        )}
        <div className="flex items-center justify-between gap-4">
          {variant && (
            <QuantityControl
              value={quantity}
              max={MAX_QUANTITY}
              labels={{ group: words("quantity"), less: words("less"), more: words("more") }}
              onChange={(next) => setQuantity(variantId, next)}
            />
          )}
          <button
            type="button"
            onClick={() => remove(variantId)}
            aria-label={t("removeItem", { name: product?.name ?? variantId, size })}
            className="min-h-11 text-small text-muted underline underline-offset-4 hover:text-ink"
          >
            {t("remove")}
          </button>
        </div>
      </div>
    </li>
  );
}

type CartViewProps = {
  products: ProductSummary[];
  /** One narrow column, for the drawer. */
  compact?: boolean;
};

export function CartView({ products, compact }: CartViewProps) {
  const t = useTranslations("Cart");
  const locale = useLocale();
  const items = useCart((state) => state.items);
  const inBrowser = useInBrowser();

  // Reserve the space instead of showing "empty" for a moment to someone with a full cart.
  if (!inBrowser) return <div aria-busy="true" className="min-h-80" />;
  if (items.length === 0) return <EmptyCart />;

  const { lines, totalMinor } = resolveCart(items, products);

  return (
    <div
      className={cn(
        "grid grid-cols-[minmax(0,1fr)] gap-10",
        !compact && "lg:grid-cols-12 lg:gap-8",
      )}
    >
      <ul
        className={cn(
          "opening [--rise:0rem] border-b border-line *:first:border-t-0",
          !compact && "lg:col-span-7",
        )}
      >
        {lines.map((line) => (
          <CartRow key={line.variantId} line={line} />
        ))}
      </ul>
      <div
        className={cn(
          "opening rounded-3xl border border-line bg-surface p-6 [--order:1] [--rise:0rem]",
          !compact && "lg:sticky lg:top-24 lg:col-span-4 lg:col-start-9 lg:self-start lg:p-8",
        )}
      >
        <p className="flex items-baseline justify-between gap-4">
          <span>{t("total")}</span>
          <span data-total className="text-title-2 tabular-nums">
            {formatPrice(totalMinor, locale)}
          </span>
        </p>
        <p className="mt-1 text-small text-muted">{t("totalHint")}</p>
        {totalMinor > 0 && (
          <ButtonLink href="/checkout" className="mt-6 w-full">
            {t("checkout")}
          </ButtonLink>
        )}
        <ButtonLink href="/shop" variant="text" className="mt-2 w-full">
          {t("continue")}
        </ButtonLink>
      </div>
    </div>
  );
}
