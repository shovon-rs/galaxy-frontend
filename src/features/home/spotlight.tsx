import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import type { Product } from "@/data/schemas/product";
import { lowestPrice } from "@/features/shop";
import { formatPrice } from "@/lib/money";

const layers = ["top", "heart", "base"] as const;

/** One oil, shown very large. */
export function Spotlight({ product }: { product: Product }) {
  const t = useTranslations("Home");
  const shop = useTranslations("Product");
  const locale = useLocale();

  return (
    <section className="page-margins grid grid-cols-[minmax(0,1fr)] items-center gap-6 overflow-x-clip pt-16 pb-24 wide:grid-cols-12 wide:gap-8 wide:py-24 flat:py-16">
      {/* The photo has wide empty margins, so it is drawn larger than its space. */}
      <div
        data-bleed
        className="flex h-[58svh] items-center justify-center wide:col-span-6 wide:h-[78svh]"
      >
        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          width={1200}
          height={1500}
          sizes="(min-width: 64rem) 84svh, 58svh"
          className="reveal-zoom h-[122%] w-auto max-w-none"
        />
      </div>
      <div className="reveal wide:col-span-6">
        <h2 className="text-display">{product.name}</h2>
        <p className="mt-5 max-w-[40ch] text-title-3 text-muted">{product.description}</p>
        <dl className="mt-8 border-t border-line wide:mt-12">
          {layers.map((layer) => (
            <div
              key={layer}
              className="grid grid-cols-[6rem_1fr] items-baseline border-b border-line py-4 wide:grid-cols-[9rem_1fr]"
            >
              <dt className="text-muted">{t(`${layer}Title`)}</dt>
              <dd className="text-title-3">{product.notes[layer].join(", ")}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 wide:mt-10">
          <ButtonLink href={`/shop/${product.slug}`}>
            {t("spotlightLink", { name: product.name })}
          </ButtonLink>
          <p className="tabular-nums">
            {shop("from", { price: formatPrice(lowestPrice(product), locale) })}
          </p>
        </div>
        {product.isPlaceholder && <p className="mt-6 text-small text-muted">{shop("sample")}</p>}
      </div>
    </section>
  );
}
