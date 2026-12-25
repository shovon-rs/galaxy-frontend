import Image from "next/image";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import poster from "../../../public/images/golden-ripples-poster.webp";
import { BackgroundVideo } from "@/components/background-video";

// The brightest ripples are on the right, away from the text on wide screens.
const pictureStyle =
  "absolute inset-0 h-full w-full object-cover object-[72%_50%] wide:object-center";

/** The first screen. The 3D story follows it. */
export function Hero() {
  const t = useTranslations("Home");

  return (
    <section data-hero className="relative z-10 -mt-16 flex min-h-svh overflow-hidden">
      <Image
        src={poster}
        alt=""
        loading="eager"
        fetchPriority="high"
        sizes="(max-aspect-ratio: 1/1) 75svh, 100vw"
        className={pictureStyle}
      />
      <BackgroundVideo name="golden-ripples" className={pictureStyle} />
      {/* Darkens the picture under the text, so the words stay readable on every frame. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-canvas from-15% via-canvas/75 via-45% to-canvas/10 to-80% wide:bg-linear-to-r wide:from-canvas/90 wide:from-10% wide:via-canvas/70 wide:via-40% wide:to-canvas/5 wide:rtl:bg-linear-to-l"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-canvas/85 via-canvas/55 to-transparent"
      />
      <div className="page-margins relative flex w-full flex-col justify-end pt-16 pb-16 wide:justify-center wide:pb-0">
        <h1 className="max-w-[9em] text-display">{t("title")}</h1>
        <p className="mt-5 max-w-[42ch] text-title-3 text-balance wide:mt-6">{t("subtitle")}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
          <ButtonLink href="/shop">{t("shop")}</ButtonLink>
          <ButtonLink
            href="/scent-finder"
            variant="text"
            className="text-ink hover:text-gold-bright"
          >
            {t("finder")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
