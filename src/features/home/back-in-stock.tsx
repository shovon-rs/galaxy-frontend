import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import type { ProductSummary } from "@/data/schemas/product";
import { ProductRow } from "@/features/shop";

/** Popular oils that can be bought again. */
export function BackInStock({ products }: { products: ProductSummary[] }) {
  const t = useTranslations("Home");
  if (!products.length) return null;
  return (
    <section className="page-margins py-14 lg:py-20">
      <ProductRow title={t("backTitle")} products={products} />
      <div data-enter="fade">
        <ButtonLink href="/shop" variant="text" className="mt-6">
          {t("picksAll")}
        </ButtonLink>
      </div>
    </section>
  );
}
