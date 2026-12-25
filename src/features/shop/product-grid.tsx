import Image from "next/image";
import { useTranslations } from "next-intl";
import { Fragment } from "react";
import { ButtonLink } from "@/components/button";
import type { ProductSummary } from "@/data/schemas/product";
import { ProductCard } from "./product-card";

const FEATURE_AFTER = 6;

function OudFeature() {
  const t = useTranslations("Shop");
  return (
    <li className="col-span-full my-6 lg:my-12">
      <div className="on-dark grid items-center overflow-hidden bg-ink text-canvas sm:grid-cols-2">
        <div className="p-8 lg:p-16">
          <h2 className="text-title-1">{t("featureTitle")}</h2>
          <p className="mt-4 mb-6 max-w-[32ch] text-line">{t("featureText")}</p>
          <ButtonLink
            href="/shop?family=oud"
            variant="text"
            className="text-amber-light hover:text-canvas"
          >
            {t("featureLink")}
          </ButtonLink>
        </div>
        <div className="h-full bg-canvas">
          <Image
            src="/images/oils/night-oud.webp"
            alt=""
            width={1200}
            height={1500}
            sizes="(min-width: 40rem) 46vw, 92vw"
            className="aspect-4/3 h-full w-full object-cover object-[50%_62%]"
          />
        </div>
      </div>
    </li>
  );
}

export function ProductGrid({
  products,
  feature,
}: {
  products: ProductSummary[];
  feature: boolean;
}) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
      {products.map((product, i) => (
        <Fragment key={product.id}>
          {feature && i === FEATURE_AFTER && <OudFeature />}
          <li>
            <ProductCard product={product} priority={i < 2} />
          </li>
        </Fragment>
      ))}
    </ul>
  );
}
