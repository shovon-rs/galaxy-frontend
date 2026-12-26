import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";

/** Line drawings in a 48 x 48 square. */
const reasons = {
  small: "M9 40V28h8v12zM11 28v-5h4v5M21 40V22h9v18zM23 22v-6h5v6M34 40V15h7v25zM35 15V8h5v7",
  oil: "M24 6c7 9 12 15 12 22a12 12 0 0 1-24 0c0-7 5-13 12-22zM18 29a6 6 0 0 0 6 6",
  dubai: "M4 14h24v20H4zM28 21h8l8 7v6H28zM12 34a4 4 0 1 0 .01 0M35 34a4 4 0 1 0 .01 0",
  business:
    "M6 18l4-10h28l4 10M6 18v22h36V18zM18 40V28h12v12M6 18a6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0",
  person: "M8 27v-3a16 16 0 0 1 32 0v3M8 27h6v11H8zM34 27h6v11h-6zM40 38c0 4-5 5-11 5",
  payment: "M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11zM17 24l5 5 9-10",
} as const;

/** Plain reasons to buy. Each one must stay true: they are promises to the shopper. */
export function WhyUs() {
  const t = useTranslations("Home");
  return (
    <section className="page-margins py-14 lg:py-24">
      <div className="reveal mx-auto max-w-[46rem] text-center">
        <h2 className="text-title-1">{t("whyTitle")}</h2>
        <p className="mt-4 text-muted wide:text-title-3">{t("whyText")}</p>
      </div>
      {/* The gaps show the colour behind, which draws the lines between the reasons. */}
      <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {(Object.keys(reasons) as (keyof typeof reasons)[]).map((reason) => (
          <li
            key={reason}
            className="flex gap-5 bg-surface p-6 sm:flex-col sm:items-center sm:gap-0 sm:px-8 sm:py-10 sm:text-center"
          >
            <svg
              viewBox="0 0 48 48"
              aria-hidden="true"
              className="size-10 shrink-0 text-gold sm:size-14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={reasons[reason]} />
            </svg>
            <div>
              <h3 className="text-title-3 font-medium sm:mt-6">{t(`why.${reason}Title`)}</h3>
              <p className="mt-1.5 max-w-[34ch] text-muted sm:mt-2">{t(`why.${reason}Text`)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 lg:mt-10">
        <ButtonLink href="/wholesale">{t("whyWholesale")}</ButtonLink>
        <ButtonLink href="/about" variant="text">
          {t("whyAbout")}
        </ButtonLink>
      </div>
    </section>
  );
}
