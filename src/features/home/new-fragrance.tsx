import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import type { Product, ProductSummary } from "@/data/schemas/product";
import { lowestPrice, ProductCard } from "@/features/shop";
import { formatPrice } from "@/lib/money";
import { SectionHeading } from "@/components/section-heading";

const layers = ["top", "heart", "base"] as const;

type NewFragranceProps = { newest: Product; others: ProductSummary[] };

/** The newest oil, shown large, with two more new ones beside it. */
export function NewFragrance({ newest, others }: NewFragranceProps) {
  const t = useTranslations("Home");
  const shop = useTranslations("Product");
  const locale = useLocale();
  const { name, notes } = newest;

  return (
    <section className="page-margins py-14 lg:py-20">
      <SectionHeading title={t("newTitle")}>
        <ButtonLink href="/shop" variant="text">
          {t("picksAll")}
        </ButtonLink>
      </SectionHeading>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        <article
          data-enter="fade"
          className="relative col-span-2 flex flex-col overflow-hidden rounded-3xl border border-line bg-surface sm:flex-row"
        >
          <div className="relative aspect-[4/5] sm:aspect-auto sm:min-h-[26rem] sm:w-1/2 lg:w-[56%]">
            <Image
              data-enter="picture"
              src={newest.images[0].src}
              alt={newest.images[0].alt}
              fill
              sizes="(min-width: 64rem) 24vw, (min-width: 40rem) 47vw, 94vw"
              className="object-cover lg:object-right"
            />
          </div>
          <p className="absolute start-3 top-3 rounded-full bg-gold px-3 py-1 text-small font-medium text-canvas">
            {shop("arrival.new")}
          </p>
          <div className="flex flex-col justify-center p-5 sm:w-1/2 sm:p-7 lg:w-[44%] lg:p-6">
            <h3 className="text-title-1">{name}</h3>
            <p className="mt-4 text-muted">{newest.description}</p>
            <dl className="mt-6 border-t border-line text-small">
              {layers.map((layer) => (
                <div
                  key={layer}
                  data-enter="rise"
                  className="grid grid-cols-[4rem_1fr] border-b border-line py-2.5"
                >
                  <dt className="text-muted">{t(`${layer}Title`)}</dt>
                  <dd>{notes[layer].join(", ")}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-title-3 tabular-nums">
              {shop("from", { price: formatPrice(lowestPrice(newest), locale) })}
            </p>
            <ButtonLink href={`/shop/${newest.slug}`} className="mt-4 text-center lg:px-4">
              {t("newLink", { name })}
            </ButtonLink>
          </div>
        </article>
        {others.map((product) => (
          <div key={product.id} data-enter="fade">
            <ProductCard product={product} headingLevel="h3" />
          </div>
        ))}
      </div>
      {newest.isPlaceholder && <p className="mt-6 text-small text-muted">{shop("sample")}</p>}
    </section>
  );
}
