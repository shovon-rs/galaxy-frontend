import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import type { ProductSummary } from "@/data/schemas/product";
import { ProductCard } from "@/features/shop";

export function BestPicks({ products }: { products: ProductSummary[] }) {
  const t = useTranslations("Home");
  return (
    <section className="page-margins section-space">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 lg:mb-14">
        <h2 className="text-title-1">{t("picksTitle")}</h2>
        <ButtonLink href="/shop" variant="text">
          {t("picksAll")}
        </ButtonLink>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} headingLevel="h3" />
          </li>
        ))}
      </ul>
    </section>
  );
}
