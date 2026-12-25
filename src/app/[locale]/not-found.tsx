import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <div className="page-margins section-space">
      <h1 className="text-title-1">{t("title")}</h1>
      <p className="mt-4 mb-8 text-muted">{t("text")}</p>
      <ButtonLink href="/shop">{t("shop")}</ButtonLink>
    </div>
  );
}
