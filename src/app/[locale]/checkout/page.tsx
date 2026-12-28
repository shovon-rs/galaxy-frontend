import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { productRepository } from "@/data/repositories";
import { CheckoutView } from "@/features/checkout";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Checkout");
  return { title: t("title"), robots: { index: false } };
}

export default async function CheckoutPage() {
  const t = await getTranslations("Checkout");
  return (
    <div className="page-margins pt-10 pb-24 lg:pt-16 lg:pb-40">
      <h1 className="opening mb-10 text-display lg:mb-14">{t("title")}</h1>
      <CheckoutView products={await productRepository.listSummaries()} />
    </div>
  );
}
