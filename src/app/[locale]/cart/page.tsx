import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { productRepository } from "@/data/repositories";
import { CartView } from "@/features/cart";
import { isAvailable, Suggestions } from "@/features/shop";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Cart");
  return { title: t("title"), robots: { index: false } };
}

export default async function CartPage() {
  const t = await getTranslations("Cart");
  const products = await productRepository.listSummaries();
  const popular = products.filter((product) => product.featured && isAvailable(product));
  const others = products.filter((product) => !product.featured && isAvailable(product));
  return (
    <div className="page-margins pt-10 pb-24 lg:pt-16 lg:pb-40">
      <h1 className="opening mb-10 text-display lg:mb-14">{t("title")}</h1>
      <CartView products={products} />
      <section className="mt-20 lg:mt-32">
        <Suggestions title={t("more")} products={[...popular, ...others]} />
      </section>
    </div>
  );
}
