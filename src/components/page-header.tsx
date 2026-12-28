import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import dropImage from "../../public/images/falling-drop-poster.webp";
import dubaiImage from "../../public/images/dubai-poster.webp";
import globeImage from "../../public/images/globe-still.webp";
import oilImage from "../../public/images/perfume-oils-wide-poster.webp";
import orangeImage from "../../public/images/scene-bitter-orange.webp";
import irisImage from "../../public/images/scene-pale-iris.webp";
import vanillaImage from "../../public/images/scene-vanilla-husk.webp";
import { BackgroundVideo } from "./background-video";
import { Entrances } from "@/motion/entrances";

/** Pictures that fill the header, with a video over them. */
const wide = {
  drop: { image: dropImage, video: "falling-drop" },
  dubai: { image: dubaiImage, video: "dubai" },
} as const;

/** Pictures of the oils. They stand whole at the end of the header, and fade towards the title. */
const side = {
  oil: oilImage,
  orange: orangeImage,
  iris: irisImage,
  vanilla: vanillaImage,
  globe: globeImage,
} as const;

export type HeaderPicture = keyof typeof wide | keyof typeof side;

const wideStyle =
  "absolute inset-0 h-full w-full object-cover object-[72%_50%] mask-b-from-55% mask-b-to-100% wide:object-center";

function WidePicture({ name }: { name: keyof typeof wide }) {
  const { image, video } = wide[name];
  return (
    <div className="group/picture absolute inset-0">
      <Image
        src={image}
        alt=""
        loading="eager"
        fetchPriority="high"
        sizes="(max-aspect-ratio: 1/1) 110svh, 100vw"
        // Hidden once the video covers it, or it would show through the faded edge.
        className={`${wideStyle} transition-opacity delay-500 duration-300 group-has-[video[data-shown]]/picture:opacity-0`}
      />
      <BackgroundVideo name={video} className={wideStyle} />
      {/* Keeps the menu and the title readable on every part of the picture. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-canvas/80 via-canvas/25 via-35% to-canvas/85"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-canvas/85 via-canvas/45 to-transparent to-75% rtl:bg-linear-to-l"
      />
    </div>
  );
}

function SidePicture({ name, compact }: { name: keyof typeof side; compact?: boolean }) {
  return (
    <div data-bleed aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <Image
        src={side[name]}
        alt=""
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 64rem) 121svh, 130vw"
        className={cn(
          // Starts under the menu, so the menu never covers the logo in a photo.
          "opening-picture absolute end-0 top-14 w-auto max-w-none mask-t-from-88% mask-t-to-100% mask-b-from-82% mask-b-to-100% md:h-[calc(100%-3.5rem)]",
          name === "globe" ? "p-4 md:me-[6%] md:pt-4 md:pb-10" : "mask-l-from-60% mask-l-to-100%",
          compact ? "h-[50vw]" : "h-68",
        )}
      />
    </div>
  );
}

type PageHeaderProps = {
  title: string;
  intro?: string;
  picture?: HeaderPicture;
  /** Lower, for a page whose content should show on the first screen. */
  compact?: boolean;
  children?: ReactNode;
};

const isWide = (name: HeaderPicture): name is keyof typeof wide => name in wide;

/** The opening of a page: a large title, with or without a picture that fades into the page. */
export function PageHeader({ title, intro, picture, compact, children }: PageHeaderProps) {
  const fills = picture && isWide(picture);
  const stands = picture && !isWide(picture);
  const later = children && <div className="opening [--order:2] [--rise:0rem]">{children}</div>;
  return (
    <header
      className={cn(
        "relative isolate -mt-16 flex items-end overflow-clip pt-16",
        fills && "min-h-[62svh] lg:min-h-[68svh]",
        stands && !compact && "md:min-h-[min(62svh,56vw)] lg:min-h-[min(66svh,44vw)]",
      )}
    >
      {fills && <WidePicture name={picture} />}
      {stands && <SidePicture name={picture} compact={compact} />}
      <div
        className={cn(
          "page-margins relative",
          compact ? "pt-5 pb-5 md:pt-10 md:pb-8 lg:pt-14 lg:pb-10" : "pb-12 lg:pb-16",
          !compact && !picture && "pt-14 lg:pt-24",
          fills && "pt-24",
          // On phones the picture comes first, and the title follows it.
          stands && !compact && "pt-64 md:pt-24",
        )}
      >
        {/* Stays clear of a bottle at the end of the header. */}
        <div className={cn(stands && "md:max-w-[56%]", stands && compact && "max-md:max-w-[58%]")}>
          <h1 className="opening max-w-[12em] text-display text-balance">{title}</h1>
          {intro && (
            <p
              className={cn(
                "opening text-title-3 text-pretty [--order:1]",
                compact
                  ? "mt-3 max-w-[64ch] max-[22.4rem]:text-body lg:mt-5"
                  : "mt-5 max-w-[42ch] lg:mt-7",
              )}
            >
              {intro}
            </p>
          )}
          {!compact && later}
        </div>
        {compact && later}
      </div>
      <Entrances />
    </header>
  );
}

/** A quiet remark, such as "these are sample products". */
export function Remark({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex max-w-[60ch] items-baseline gap-3 text-small text-muted", className)}>
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-gold"
      />
      <span>{children}</span>
    </p>
  );
}
