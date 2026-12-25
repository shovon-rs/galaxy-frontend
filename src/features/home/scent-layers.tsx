import { useTranslations } from "next-intl";

const layers = ["top", "heart", "base"] as const;

export function ScentLayers() {
  const t = useTranslations("Home");

  return (
    <section className="bg-surface">
      <div className="page-margins section-space grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-title-1">{t("unfoldTitle")}</h2>
          <p className="mt-5 max-w-[34ch] text-muted">{t("unfoldIntro")}</p>
        </div>
        <dl className="lg:col-span-6 lg:col-start-7">
          {layers.map((layer) => (
            <div
              key={layer}
              className="grid gap-1 border-t border-line py-7 sm:grid-cols-[9rem_1fr] sm:items-baseline"
            >
              <dt className="text-title-2 font-medium">{t(`${layer}Title`)}</dt>
              <dd className="text-muted">{t(`${layer}Text`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
