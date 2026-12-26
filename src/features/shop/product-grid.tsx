import Image from "next/image";
import { useTranslations } from "next-intl";
import { Fragment } from "react";
import { ButtonLink } from "@/components/button";
import type { ProductSummary } from "@/data/schemas/product";
import { ProductCard } from "./product-card";

// Fills whole rows of two and of four.
const FEATURE_AFTER = 8;

function OudFeature() {
  const t = useTranslations("Shop");
  return (
    <li className="relative isolate col-span-full my-3 flex min-h-60 items-center overflow-hidden rounded-3xl border border-line bg-canvas sm:min-h-80 lg:my-6 lg:min-h-104">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-radial-[at_75%_60%] from-gold/20 to-transparent to-65% rtl:-scale-x-100"
      />
      {/* "Lighten" removes the photo's dark background, so the glow continues behind the bottle. */}
      <Image
        src="/images/bottles/night-oud.webp"
        alt=""
        width={1200}
        height={1500}
        sizes="(min-width: 64rem) 24rem, 50vw"
        className="absolute inset-y-0 end-0 -z-10 h-full w-1/2 object-contain mix-blend-lighten"
      />
      <div className="w-3/5 p-6 sm:w-1/2 sm:p-10 lg:p-16">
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
          <li>
            <ProductCard product={product} priority={i < 4} />
          </li>
        </Fragment>
      ))}
    </ul>
  );
}
