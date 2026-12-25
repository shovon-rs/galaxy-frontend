"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Plays over the still picture behind it. Without it, the picture simply stays:
 * for reduced motion, data saving, or a phone that refuses to play.
 */
export function HeroVideo({ className }: { className?: string }) {
  const t = useTranslations("Home");
  const video = useRef<HTMLVideoElement>(null);
  const stoppedByVisitor = useRef(false);
  const [state, setState] = useState<"off" | "playing" | "paused">("off");

  useEffect(() => {
    const element = video.current;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!element || reduced || connection?.saveData) return;

    const tall = matchMedia("(max-aspect-ratio: 1/1)").matches;
    element.src = `/video/golden-ripples-${tall ? "tall" : "wide"}.mp4`;
    element.muted = true; // browsers only start silent videos by themselves

    // Play only while it can be seen.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
      else if (!stoppedByVisitor.current) element.play().catch(() => {});
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      element.pause();
      element.removeAttribute("src");
      element.load();
      setState("off");
    };
  }, []);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    stoppedByVisitor.current = !element.paused;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  };

  return (
    <>
      <video
        ref={video}
        aria-hidden="true"
        tabIndex={-1}
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => setState("playing")}
        onPause={() => setState((current) => (current === "off" ? "off" : "paused"))}
        className={cn(className, "transition-opacity duration-600", state === "off" && "opacity-0")}
      />
      {state !== "off" && (
        <button
          type="button"
          onClick={toggle}
          className="absolute end-5 bottom-4 z-10 min-h-11 rounded-full bg-[#050403]/75 px-4 text-small text-canvas underline-offset-4 hover:underline md:end-8 lg:end-20"
        >
          {state === "playing" ? t("pauseVideo") : t("playVideo")}
        </button>
      )}
    </>
  );
}
