import Image from "next/image";
import { useTranslations } from "next-intl";
import { Fragment } from "react";
import { ButtonLink } from "@/components/button";
import type { ProductSummary } from "@/data/schemas/product";
import oudScene from "../../../public/images/night-oud-scene.webp";
import { ProductCard } from "./product-card";

// Fills whole rows of two and of four.
const FEATURE_AFTER = 4;

function OudFeature() {
  const t = useTranslations("Shop");
  return (
    <li
      data-enter="fade"
      className="relative isolate col-span-full my-3 items-center overflow-hidden rounded-3xl border border-line bg-canvas sm:flex sm:min-h-80 lg:my-6 lg:min-h-120"
    >
      <Image
        src={oudScene}
        alt=""
        sizes="(min-width: 64rem) 30rem, (min-width: 40rem) 20rem, 92vw"
        className="-z-10 aspect-4/3 w-full object-cover object-[50%_45%] sm:absolute sm:inset-y-0 sm:end-0 sm:aspect-square sm:h-full sm:w-auto sm:max-w-none sm:mask-l-from-60% sm:mask-l-to-95% sm:rtl:mask-none"
      />
      <div className="p-6 sm:w-1/2 sm:p-10 lg:p-16">
        <h2 className="text-title-1">{t("featureTitle")}</h2>
        <p className="mt-3 max-w-[32ch] text-muted lg:mt-4 lg:text-title-3">{t("featureText")}</p>
        <ButtonLink href="/shop?family=oud" variant="text" className="mt-3 lg:mt-5">
          {t("featureLink")}
        </ButtonLink>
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
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
      {products.map((product, i) => (
        <Fragment key={product.id}>
          {feature && i === FEATURE_AFTER && <OudFeature />}
          <li data-enter="fade">
            <ProductCard product={product} priority={i < 4} />
          </li>
        </Fragment>
      ))}
    </ul>
  );
}
