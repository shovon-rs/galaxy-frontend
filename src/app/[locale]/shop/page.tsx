import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { ButtonLink } from "@/components/button";
import { PageHeader, Remark } from "@/components/page-header";
import { productRepository } from "@/data/repositories";
import { ProductGrid, ShopBrowser } from "@/features/shop";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Shop");
  return { title: t("title"), description: t("description") };
}

export default async function ShopPage() {
  const t = await getTranslations("Shop");
  const words = await getTranslations("Product");
  const home = await getTranslations("Home");
  const products = await productRepository.listSummaries();

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} picture="ripples" compact>
        {products.some((product) => product.isPlaceholder) && (
          <Remark className="mt-4">{words("sample")}</Remark>
        )}
      </PageHeader>
      {/* The plain list is in the page's HTML, so search engines see every oil. */}
      <div>
        <Suspense
          fallback={
            <div className="page-margins pb-24">
              <ProductGrid products={products} feature />
            </div>
          }
        >
          <ShopBrowser products={products} />
        </Suspense>
      </div>
      <section className="border-t border-line bg-surface">
        <div className="page-margins flex flex-wrap items-center justify-between gap-x-12 gap-y-7 py-16 lg:py-24">
          <div>
            <h2 className="text-title-1">{home("closingTitle")}</h2>
            <p className="mt-3 max-w-[52ch] text-pretty text-muted">{home("closingText")}</p>
          </div>
          <ButtonLink href="/scent-finder">{home("finder")}</ButtonLink>
        </div>
      </section>
    </>
  );
}
