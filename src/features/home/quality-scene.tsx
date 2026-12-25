import { useTranslations } from "next-intl";
import Image from "next/image";
import bottle from "../../../public/images/bottle-still.webp";

/** Second scene. The extra height gives the bottle time to fill while the text stays in place. */
export function QualityScene() {
  const t = useTranslations("Home");

  return (
    <section className="motion-safe:min-h-[220svh]">
      <div
        data-pinned
        className="page-margins sticky top-0 grid min-h-svh grid-rows-[1fr_auto] gap-6 pt-20 pb-10 lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:pb-16"
      >
        <div className="flex min-h-0 items-center justify-center lg:order-2 lg:col-span-5">
          <div
            data-still="bottle"
            className="transition-opacity duration-600 group-data-[stage=ready]/story:opacity-0"
          >
            <Image
              src={bottle}
              alt=""
              sizes="(min-width: 64rem) 55svh, 38svh"
              className="h-[52svh] w-auto mask-x-from-88% mask-x-to-100% mask-b-from-94% mask-b-to-100% lg:h-[74svh]"
            />
          </div>
        </div>
        <div className="lg:order-1 lg:col-span-6">
          <h2 className="max-w-[9em] text-title-1">{t("qualityTitle")}</h2>
          <p className="mt-5 max-w-[34ch] text-muted lg:text-title-3">{t("qualityText")}</p>
        </div>
      </div>
    </section>
  );
}
