import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/button";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Cart");
  return { title: t("title"), robots: { index: false } };
}

// Phase 3 adds the item list. Until products exist, a cart can only be empty.
export default function CartPage() {
  const t = useTranslations("Cart");
  return (
    <div className="page-margins section-space">
      <h1 className="text-title-1">{t("title")}</h1>
      <p className="mt-6">{t("empty")}</p>
      <p className="mt-1 mb-8 text-muted">{t("emptyHint")}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <ButtonLink href="/shop">{t("shop")}</ButtonLink>
        <ButtonLink href="/scent-finder" variant="text">
          {t("finder")}
        </ButtonLink>
      </div>
    </div>
  );
}
