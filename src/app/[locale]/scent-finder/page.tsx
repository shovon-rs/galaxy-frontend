import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { productRepository } from "@/data/repositories";
import { ScentFinder } from "@/features/scent-finder";
import { Entrances } from "@/motion/entrances";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Finder");
  return { title: t("title"), description: t("description") };
}

export default async function ScentFinderPage() {
  const t = await getTranslations("Finder");
  return (
    <div className="page-margins pt-10 pb-24 lg:pt-16 lg:pb-40">
      <h1 className="mb-10 text-title-3 text-muted">{t("title")}</h1>
      <ScentFinder products={await productRepository.listSummaries()} />
      <Entrances />
    </div>
  );
}
