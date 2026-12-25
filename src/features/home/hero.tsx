import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import { OilDrop } from "./oil-drop";

export function Hero() {
  const t = useTranslations("Home");

  return (
    <section
      data-scene="hero"
      data-pinned
      className="page-margins grid min-h-[calc(100svh-4rem)] grid-rows-[1fr_auto] gap-8 pt-6 pb-10 wide:grid-cols-12 wide:grid-rows-1 wide:items-center wide:pb-16 flat:pb-5"
    >
      <div className="flex min-h-0 items-center justify-center wide:order-2 wide:col-span-5">
        <div
          data-still="drop"
          className="transition-opacity duration-600 group-data-[stage=ready]/story:opacity-0"
        >
          <OilDrop className="animate-drop h-[36svh] max-h-[34rem] w-auto wide:h-[62svh]" />
        </div>
      </div>
      <div data-story-leave className="wide:order-1 wide:col-span-7">
        <h1 className="max-w-[9em] text-display">{t("title")}</h1>
        <p className="mt-5 text-title-3 text-muted">{t("intro")}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2">
          <ButtonLink href="/shop">{t("shop")}</ButtonLink>
          <ButtonLink href="/scent-finder" variant="text">
            {t("finder")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
