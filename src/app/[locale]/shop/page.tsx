import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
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
  const products = await productRepository.listSummaries();

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} picture="ripples">
        {products.some((product) => product.isPlaceholder) && (
          <Remark className="mt-6">{words("sample")}</Remark>
        )}
      </PageHeader>
      <div className="page-margins pt-6 pb-24 lg:pt-10 lg:pb-40">
        {/* The plain list is in the page's HTML, so search engines see every oil. */}
        <Suspense fallback={<ProductGrid products={products} feature />}>
          <ShopBrowser products={products} />
        </Suspense>
      </div>
    </>
  );
}
