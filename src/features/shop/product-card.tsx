import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Button, ButtonLink } from "@/components/button";
import type { ProductSummary } from "@/data/schemas/product";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/money";
import { AddButton } from "./add-button";
import { startingVariant } from "./filter";

type ProductCardProps = {
  product: ProductSummary;
  /** Loads the picture at once. Use it only for cards on the first screen. */
  priority?: boolean;
  headingLevel?: "h2" | "h3";
  /** A short word over the picture, such as "New". */
  badge?: string;
  /** A short remark under the price. */
  children?: ReactNode;
};

export function ProductCard({
  product,
  priority,
  headingLevel: Heading = "h2",
  badge,
  children,
}: ProductCardProps) {
  const t = useTranslations("Product");
  const locale = useLocale();
  const { name, notes } = product;
  const variant = startingVariant(product);

  return (
    <article className="group @container relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-300 hover:border-gold/50">
      <div className="overflow-hidden">
        <Image
          src={product.images[0].src}
          alt=""
          width={1200}
          height={1500}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          sizes="(min-width: 64rem) 24vw, 46vw"
          className={cn(
            "h-auto w-full transition-transform duration-600 ease-oil group-hover:scale-[1.03]",
            !variant.available && "opacity-55",
          )}
        />
      </div>
      {badge && (
        <p className="absolute start-3 top-3 rounded-full bg-gold px-3 py-1 text-small font-medium text-canvas">
          {badge}
        </p>
      )}
      <div className="flex flex-1 flex-col p-3 pt-4 @2xs:p-5">
        <Heading className="text-title-3 font-medium">{name}</Heading>
        <p className="mt-1 text-small text-muted">
          {[notes.top[0], notes.heart[0], notes.base[0]].join(", ")}
        </p>
        <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 tabular-nums">
          {t("from", { price: formatPrice(variant.priceMinor, locale) })}
          <span className="text-small text-muted">{t("sizeMl", { size: variant.sizeMl })}</span>
        </p>
        {children}
        <div className="mt-auto grid gap-2 pt-5 @2xs:grid-cols-2">
          {/* This link covers the whole card, so the picture and name open the oil too. */}
          <ButtonLink
            href={`/shop/${product.slug}`}
            variant="secondary"
            size="small"
            className="self-start after:absolute after:inset-0"
          >
            <span>
              {t("learnMore")}
              <span className="sr-only">: {name}</span>
            </span>
          </ButtonLink>
          {variant.available ? (
            <AddButton name={name} variant={variant} />
          ) : (
            <Button size="small" disabled>
              {t("outOfStock")}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
