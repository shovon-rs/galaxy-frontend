import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import type { ProductSummary } from "@/data/schemas/product";
import { ProductCard } from "@/features/shop";
import { SlidingRow } from "./sliding-row";

/** Popular oils that can be bought again. */
export function BackInStock({ products }: { products: ProductSummary[] }) {
  const t = useTranslations("Home");
  if (!products.length) return null;
  return (
    <section className="page-margins py-14 lg:py-20">
      <SlidingRow
        title={t("backTitle")}
        className="auto-cols-[min(72%,17rem)] lg:auto-cols-[calc((100%-4.5rem)/4)]"
      >
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} headingLevel="h3" badge={t("backBadge")} />
          </li>
        ))}
      </SlidingRow>
      <ButtonLink href="/shop" variant="text" className="mt-6">
        {t("picksAll")}
      </ButtonLink>
    </section>
  );
}
