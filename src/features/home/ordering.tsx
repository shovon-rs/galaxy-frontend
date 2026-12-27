import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";

const steps = ["one", "two", "three"] as const;

/** How an order works. It must stay true while orders are sent as a message. */
export function Ordering() {
  const t = useTranslations("Home");
  return (
    <section className="page-margins section-space">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h2 data-enter="title" className="max-w-[12em] text-title-1">
          {t("orderingTitle")}
        </h2>
        <ButtonLink href="/delivery-returns" variant="text">
          {t("orderingLink")}
        </ButtonLink>
      </div>
      <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-16 lg:gap-14">
        {steps.map((step, i) => (
          <li key={step} data-enter="card" className="border-t border-gold/50 pt-6">
            <p aria-hidden="true" className="text-title-1 text-gold tabular-nums">
              {i + 1}
            </p>
            <h3 className="mt-6 text-title-3 font-medium lg:mt-10">{t(`ordering.${step}Title`)}</h3>
            <p className="mt-2 max-w-[38ch] text-muted">{t(`ordering.${step}Text`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
