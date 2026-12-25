import Image from "next/image";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import poster from "../../../public/images/golden-ripples-poster.webp";
import { HeroVideo } from "./hero-video";

// The brightest ripples are on the right, away from the text on wide screens.
const pictureStyle =
  "absolute inset-0 h-full w-full object-cover object-[72%_50%] wide:object-center";

/** The first screen. The 3D story follows it. */
export function Hero() {
  const t = useTranslations("Home");

  return (
    <section
      data-hero
      className="on-dark relative z-10 flex min-h-[calc(100svh-4rem)] overflow-hidden bg-[#050403] text-canvas"
    >
      <Image
        src={poster}
        alt=""
        loading="eager"
        fetchPriority="high"
        sizes="(max-aspect-ratio: 1/1) 75svh, 100vw"
        className={pictureStyle}
      />
      <HeroVideo className={pictureStyle} />
      {/* Darkens the picture under the text, so the words stay readable on every frame. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-[#050403] from-15% via-[#050403]/75 via-45% to-[#050403]/10 to-80% wide:bg-linear-to-r wide:from-[#050403]/90 wide:from-10% wide:via-[#050403]/70 wide:via-40% wide:to-[#050403]/5 wide:rtl:bg-linear-to-l"
      />
      <div className="page-margins relative flex w-full flex-col justify-end pb-16 wide:justify-center wide:pb-16 flat:pb-5">
        <h1 className="max-w-[9em] text-display">{t("title")}</h1>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
          <ButtonLink href="/shop">{t("shop")}</ButtonLink>
          <ButtonLink
            href="/scent-finder"
            variant="text"
            className="text-canvas hover:text-amber-light"
          >
            {t("finder")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
