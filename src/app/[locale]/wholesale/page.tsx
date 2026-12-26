import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { productRepository } from "@/data/repositories";
import { ContactPage } from "@/features/contact";
import { isAvailable, ProductRow } from "@/features/shop";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Contact");
  return { title: t("title.wholesale"), description: t("intro.wholesale") };
}

export default async function Page() {
  const t = await getTranslations("Contact");
  const products = await productRepository.listSummaries();
  return (
    <ContactPage kind="wholesale">
      <section className="mt-20 lg:mt-32">
        <ProductRow title={t("oils")} products={products.filter(isAvailable).slice(0, 4)} />
      </section>
    </ContactPage>
  );
}
