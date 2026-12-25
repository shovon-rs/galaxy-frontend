import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { productRepository } from "@/data/repositories";
import { CartView } from "@/features/cart";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Cart");
  return { title: t("title"), robots: { index: false } };
}

export default async function CartPage() {
  const t = await getTranslations("Cart");
  return (
    <div className="page-margins pt-10 pb-24 lg:pt-16 lg:pb-40">
      <h1 className="mb-10 text-display lg:mb-14">{t("title")}</h1>
      <CartView products={await productRepository.listSummaries()} />
    </div>
  );
}
