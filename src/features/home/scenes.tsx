import Image from "next/image";
import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/button";
import bottleImage from "../../../public/images/bottle-still.webp";
import globeImage from "../../../public/images/globe-still.webp";
import ripplesImage from "../../../public/images/golden-ripples-poster.webp";
import notesImage from "../../../public/images/notes-still.webp";
import sizesImage from "../../../public/images/sizes-still.webp";
import { Scene } from "./scene";

const titleStyle = "max-w-[10em] text-title-1";
const textStyle = "mt-4 max-w-[34ch] text-muted wide:mt-5 wide:text-title-3 flat:mt-2";
const fadedEdges = "mask-x-from-88% mask-x-to-100% mask-b-from-94% mask-b-to-100%";

export function QualityScene() {
  const t = useTranslations("Home");
  return (
    <Scene
      name="quality"
      still="bottle"
      image={bottleImage}
      imageClassName={`h-[52svh] wide:h-[74svh] flat:h-[66svh] ${fadedEdges}`}
      sizes="(min-width: 64rem) 48svh, 34svh"
    >
      <h2 className={titleStyle}>{t("qualityTitle")}</h2>
      <p className={textStyle}>{t("qualityText")}</p>
    </Scene>
  );
}

const layers = ["top", "heart", "base"] as const;

export function NotesScene() {
  const t = useTranslations("Home");
  return (
    <Scene
      name="notes"
      still="notes"
      image={notesImage}
      imageClassName={`h-[40svh] short:h-[31svh] wide:h-[80svh] flat:h-[62svh] ${fadedEdges}`}
      sizes="(min-width: 64rem) 52svh, 26svh"
    >
      <h2 className={titleStyle}>{t("unfoldTitle")}</h2>
      <p className={textStyle}>{t("unfoldIntro")}</p>
      <dl className="mt-5 wide:mt-10 flat:mt-3">
        {layers.map((layer, i) => (
          <div
            key={layer}
            // The 3D scene writes --note-1 to --note-3 as each layer appears in the bottle.
            style={{ opacity: `var(--note-${i + 1}, 1)` } as CSSProperties}
            className="grid grid-cols-[5rem_1fr] items-baseline border-t border-line py-2.5 wide:grid-cols-[9rem_1fr] wide:py-5 flat:grid-cols-[5rem_1fr] flat:py-1.5"
          >
            <dt className="text-title-3 font-medium wide:text-title-2 flat:text-title-3">
              {t(`${layer}Title`)}
            </dt>
            <dd className="text-small text-muted wide:text-body flat:text-small">
              {t(`${layer}Text`)}
            </dd>
          </div>
        ))}
      </dl>
    </Scene>
  );
}

export function SizesScene() {
  const t = useTranslations("Home");
  return (
    <Scene
      name="sizes"
      still="sizes"
      image={sizesImage}
      imageClassName={`h-[min(40svh,96vw)] wide:h-[min(56svh,34vw)] ${fadedEdges}`}
      sizes="(min-width: 64rem) 48vw, 134vw"
    >
      <h2 className={titleStyle}>{t("sizesTitle")}</h2>
      <p className={textStyle}>{t("sizesText")}</p>
    </Scene>
  );
}

export function GlobeScene() {
  const t = useTranslations("Home");
  return (
    <Scene
      name="globe"
      still="globe"
      image={globeImage}
      imageClassName="h-[min(46svh,92vw)] wide:h-[min(68svh,38vw)]"
      sizes="(min-width: 64rem) 38vw, 92vw"
      leaves={false}
    >
      <h2 className={titleStyle}>{t("globeTitle")}</h2>
      <p className={textStyle}>{t("globeText")}</p>
    </Scene>
  );
}

/** Quiet end of the page, after the 3D. */
export function ClosingSection() {
  const t = useTranslations("Home");
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        data-enter="fade"
        src={ripplesImage}
        alt=""
        sizes="(max-aspect-ratio: 1/1) 130vw, 100vw"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_50%] wide:object-center"
      />
      {/* Joins the picture to the dark page above and below, and keeps the text readable. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-canvas/70 bg-linear-to-b from-canvas via-transparent to-canvas wide:bg-canvas/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-canvas/90 to-transparent to-75% rtl:bg-linear-to-l"
      />
      <div className="page-margins section-space">
        <h2 data-enter="title" className="max-w-[12em] text-title-1">
          {t("closingTitle")}
        </h2>
        <p data-enter="rise" className="mt-4 max-w-[34ch] wide:mt-5 wide:text-title-3">
          {t("closingText")}
        </p>
        <div data-enter="fade" className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
          <ButtonLink href="/scent-finder">{t("finder")}</ButtonLink>
          <ButtonLink href="/shop" variant="text">
            {t("shop")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
