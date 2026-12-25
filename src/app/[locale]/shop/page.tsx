import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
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
    <div className="page-margins pt-10 pb-24 lg:pt-16 lg:pb-40">
      <h1 className="mb-8 text-title-1 lg:mb-12">{t("title")}</h1>
      {products.some((product) => product.isPlaceholder) && (
        <p className="mb-8 border-s-2 border-amber ps-4 text-small">{words("sample")}</p>
      )}
      {/* The plain list is in the page's HTML, so search engines see every oil. */}
      <Suspense fallback={<ProductGrid products={products} feature />}>
        <ShopBrowser products={products} />
      </Suspense>
    </div>
  );
}
