"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useTranslations("Error");
  return (
    <div className="page-margins section-space">
      <h1 className="text-title-1">{t("title")}</h1>
      <p className="mt-4 mb-8 text-muted">{t("text")}</p>
      <Button onClick={reset}>{t("retry")}</Button>
    </div>
  );
}
