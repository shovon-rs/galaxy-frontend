import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import { PageHeader } from "@/components/page-header";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <PageHeader title={t("title")} intro={t("text")} picture="ripples">
      <ButtonLink href="/shop" className="mt-8">
        {t("shop")}
      </ButtonLink>
    </PageHeader>
  );
}
