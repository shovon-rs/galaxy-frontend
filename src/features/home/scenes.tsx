import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/button";
import bottleImage from "../../../public/images/bottle-still.webp";
import globeImage from "../../../public/images/globe-still.webp";
import notesImage from "../../../public/images/notes-still.webp";
import sizesImage from "../../../public/images/sizes-still.webp";
import { Scene } from "./scene";

const titleStyle = "max-w-[10em] text-title-1";
const textStyle = "mt-4 max-w-[34ch] text-muted lg:mt-5 lg:text-title-3";
const fadedEdges = "mask-x-from-88% mask-x-to-100% mask-b-from-94% mask-b-to-100%";

export function QualityScene() {
  const t = useTranslations("Home");
  return (
    <Scene
      name="quality"
      still="bottle"
      image={bottleImage}
      imageClassName={`h-[52svh] lg:h-[74svh] ${fadedEdges}`}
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
      imageClassName={`h-[40svh] short:h-[31svh] lg:h-[80svh] ${fadedEdges}`}
      sizes="(min-width: 64rem) 52svh, 26svh"
    >
      <h2 className={titleStyle}>{t("unfoldTitle")}</h2>
      <p className={textStyle}>{t("unfoldIntro")}</p>
      <dl className="mt-5 lg:mt-10">
        {layers.map((layer, i) => (
          <div
            key={layer}
            // The 3D scene writes --note-1 to --note-3 as each layer appears in the bottle.
            style={{ opacity: `var(--note-${i + 1}, 1)` } as CSSProperties}
            className="grid grid-cols-[5rem_1fr] items-baseline border-t border-line py-2.5 lg:grid-cols-[9rem_1fr] lg:py-5"
          >
            <dt className="text-title-3 font-medium lg:text-title-2">{t(`${layer}Title`)}</dt>
            <dd className="text-small text-muted lg:text-body">{t(`${layer}Text`)}</dd>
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
      imageClassName={`h-[min(40svh,96vw)] lg:h-[min(56svh,34vw)] ${fadedEdges}`}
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
      imageClassName="h-[min(46svh,92vw)] lg:h-[min(68svh,38vw)]"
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
    <section className="bg-surface">
      <div className="page-margins section-space">
        <h2 className="max-w-[12em] text-title-1">{t("closingTitle")}</h2>
        <p className={textStyle}>{t("closingText")}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
          <ButtonLink href="/scent-finder">{t("finder")}</ButtonLink>
          <ButtonLink href="/shop" variant="text">
            {t("shop")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
