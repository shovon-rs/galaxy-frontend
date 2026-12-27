import { getImageProps } from "next/image";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import posterTall from "../../../public/images/perfume-oils-tall-poster.webp";
import posterWide from "../../../public/images/perfume-oils-wide-poster.webp";
import { BackgroundVideo } from "@/components/background-video";

// This section follows the shape of the screen, like the video files do: the bottle is on the
// right on wide screens, and above the text on tall ones. See "hero-film" in globals.css.
const pictureStyle = "hero-film absolute object-cover";

/** The first screen: the oils themselves, so visitors see at once what is sold. */
export function Hero() {
  const t = useTranslations("Home");
  const { props: wide } = getImageProps({ src: posterWide, alt: "", sizes: "max(100vw, 178svh)" });
  const { props: tall } = getImageProps({
    src: posterTall,
    alt: "",
    sizes: "min(100vw, 50svh)",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <section
      data-hero
      className="group/hero relative z-10 -mt-16 flex min-h-svh flex-col overflow-hidden"
    >
      <div className="landscape:absolute landscape:inset-0 portrait:relative portrait:min-h-56 portrait:flex-1">
        <div className="absolute inset-0 [container-type:size]">
          <picture>
            <source media="(orientation: landscape)" srcSet={wide.srcSet} sizes={wide.sizes} />
            {/* Hidden once the video covers it, or it would show through the faded sides. */}
            <img
              {...tall}
              alt=""
              className={`${pictureStyle} transition-opacity delay-500 duration-300 group-has-[video[data-shown]]/hero:opacity-0`}
            />
          </picture>
          <BackgroundVideo name="perfume-oils" className={pictureStyle} />
        </div>
      </div>
      {/* Darkens the picture under the text, so the words stay readable on every frame. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-canvas/85 from-20% via-canvas/45 via-45% to-transparent to-62% portrait:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-canvas/85 to-transparent flat:from-canvas flat:via-canvas/75"
      />
      <div className="page-margins relative flex w-full flex-col pb-10 md:pb-16 landscape:flex-1 landscape:justify-center landscape:pt-16 landscape:pb-0 flat:pb-4">
        <div className="landscape:max-w-[46%]">
          <h1 className="opening max-w-[9em] text-display flat:text-title-1">{t("title")}</h1>
          <p className="opening mt-4 [--order:1] max-w-[34ch] text-title-3 text-pretty landscape:mt-6 flat:mt-3">
            {t("subtitle")}
          </p>
          <div className="opening mt-6 flex [--order:2] [--rise:0rem] flex-wrap items-center gap-x-7 gap-y-2 landscape:mt-8 flat:mt-5">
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
      </div>
    </section>
  );
}
