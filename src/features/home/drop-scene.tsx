import { useTranslations } from "next-intl";
import { OilDrop } from "./oil-drop";

/** The first 3D scene, after the opening video. */
export function DropScene() {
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
          <OilDrop className="h-[36svh] max-h-[34rem] w-auto wide:h-[62svh]" />
        </div>
      </div>
      <div data-story-leave className="wide:order-1 wide:col-span-6">
        <h2 className="max-w-[10em] text-title-1">{t("intro")}</h2>
      </div>
    </section>
  );
}
