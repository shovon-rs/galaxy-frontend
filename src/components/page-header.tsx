import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import dropImage from "../../public/images/falling-drop-poster.webp";
import ripplesImage from "../../public/images/golden-ripples-poster.webp";
import { BackgroundVideo } from "./background-video";

const pictureStyle =
  "absolute inset-0 h-full w-full object-cover object-[72%_50%] mask-b-from-55% mask-b-to-100% wide:object-center";

type PageHeaderProps = {
  title: string;
  intro?: string;
  picture?: "ripples" | "drop";
  /** Plays the video of the picture over it. */
  video?: boolean;
  /** Lower, for a page whose content should show on the first screen. */
  compact?: boolean;
  children?: ReactNode;
};

/** The opening of a page: a large title, with or without a picture that fades into the page. */
export function PageHeader({ title, intro, picture, video, compact, children }: PageHeaderProps) {
  return (
    <header
      className={cn(
        "relative isolate -mt-16 flex overflow-clip pt-16",
        "items-end",
        picture && !compact && "min-h-[62svh] lg:min-h-[68svh]",
      )}
    >
      {picture && (
        <div className="group/picture absolute inset-0">
          <Image
            src={picture === "drop" ? dropImage : ripplesImage}
            alt=""
            loading="eager"
            fetchPriority="high"
            sizes="(max-aspect-ratio: 1/1) 110svh, 100vw"
            // Hidden once the video covers it, or it would show through the faded edge.
            className={`${pictureStyle} transition-opacity delay-500 duration-300 group-has-[video[data-shown]]/picture:opacity-0`}
          />
          {video && (
            <BackgroundVideo
              name={picture === "drop" ? "falling-drop" : "golden-ripples"}
              className={pictureStyle}
            />
          )}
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
      )}
      <div
        className={cn(
          "page-margins relative",
          compact ? "pt-10 pb-8 lg:pt-14 lg:pb-10" : "pb-12 lg:pb-16",
          !compact && (picture ? "pt-24" : "pt-14 lg:pt-24"),
        )}
      >
        <h1 className="max-w-[12em] text-display text-balance">{title}</h1>
        {intro && (
          <p
            className={cn(
              "text-title-3 text-pretty",
              compact ? "mt-3 max-w-[64ch] lg:mt-5" : "mt-5 max-w-[42ch] lg:mt-7",
            )}
          >
            {intro}
          </p>
        )}
        {children}
      </div>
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
