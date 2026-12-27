import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import { LineIcon, type LineIconName } from "@/components/line-icon";

const reasons = {
  small: "sizes",
  oil: "drop",
  dubai: "truck",
  business: "shop",
  person: "person",
  payment: "shield",
} as const satisfies Record<string, LineIconName>;

/** Plain reasons to buy. Each one must stay true: they are promises to the shopper. */
export function WhyUs() {
  const t = useTranslations("Home");
  return (
    <section className="page-margins pt-14 pb-4 lg:py-24">
      <div className="mx-auto max-w-[46rem] text-center">
        <h2 data-enter="title" className="text-title-1">
          {t("whyTitle")}
        </h2>
        <p data-enter="rise" className="mt-4 text-muted wide:text-title-3">
          {t("whyText")}
        </p>
      </div>
      {/* The gaps show the colour behind, which draws the lines between the reasons. */}
      <ul
        data-enter="fade"
        className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:mt-14 lg:grid-cols-3"
      >
        {(Object.keys(reasons) as (keyof typeof reasons)[]).map((reason) => (
          <li
            key={reason}
            className="flex gap-5 bg-surface p-6 sm:flex-col sm:items-center sm:gap-0 sm:px-8 sm:py-10 sm:text-center"
          >
            <div data-enter="draw" className="shrink-0">
              <LineIcon name={reasons[reason]} className="size-10 text-gold sm:size-14" />
            </div>
            <div data-enter="rise">
              <h3 className="text-title-3 font-medium sm:mt-6">{t(`why.${reason}Title`)}</h3>
              <p className="mt-1.5 max-w-[34ch] text-muted sm:mt-2">{t(`why.${reason}Text`)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div
        data-enter="fade"
        className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 lg:mt-10"
      >
        <ButtonLink href="/wholesale">{t("whyWholesale")}</ButtonLink>
        <ButtonLink href="/about" variant="text">
          {t("whyAbout")}
        </ButtonLink>
      </div>
    </section>
  );
}
