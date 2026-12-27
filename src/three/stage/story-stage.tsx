"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { detectQuality, lowerQuality, type Quality } from "./quality";

const loadCanvas = () => import("./story-canvas");
const StoryCanvas = dynamic(loadCanvas, { ssr: false });

const DOWNLOAD_DELAY = 2000;

/** The first signs of a visitor. Most come before the page moves, which gives the 3D a head start. */
const signs = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;

/**
 * Wraps the story text and draws the 3D behind it. The text and still images
 * are normal HTML, so the page is complete before, or without, any 3D.
 */
export function StoryStage({ children }: { children: ReactNode }) {
  const story = useRef<HTMLDivElement>(null);
  const [quality, setQuality] = useState<Quality>("static");
  const [ready, setReady] = useState(false);

  const showStills = useCallback(() => {
    setReady(false);
    setQuality("static");
  }, []);

  useEffect(() => {
    // Starting the 3D is heavy work, so the page opens first.
    const stopWaiting = () => signs.forEach((sign) => removeEventListener(sign, begin));
    const begin = () => {
      stopWaiting();
      setQuality(detectQuality());
    };
    if (scrollY > 0) begin();
    else signs.forEach((sign) => addEventListener(sign, begin, { passive: true }));

    // Phones give little warning before they scroll, so have the code here by then.
    const download = setTimeout(() => {
      if (detectQuality() !== "static") void loadCanvas();
    }, DOWNLOAD_DELAY);

    return () => {
      clearTimeout(download);
      stopWaiting();
      // Next.js hides the previous page instead of removing it, so free the graphics memory here.
      showStills();
    };
  }, [showStills]);

  const active = quality !== "static";

  return (
    <div
      ref={story}
      data-stage={active && ready ? "ready" : "still"}
      data-quality={quality}
      className="group/story relative isolate"
    >
      {active && (
        <div
          aria-hidden="true"
          // Starts behind the menu, but shows nothing above the story: the canvas is not
          // transparent and would cover the end of the section before it.
          className="pointer-events-none absolute inset-x-0 -top-16 bottom-0 -z-10 [clip-path:inset(4rem_0_0)]"
        >
          <div className="sticky top-0 h-svh opacity-0 transition-opacity duration-600 group-data-[stage=ready]/story:opacity-100">
            <StoryCanvas
              story={story}
              quality={quality}
              onReady={() => setReady(true)}
              onSlow={() => {
                const next = lowerQuality(quality);
                if (next === "static") showStills();
                else setQuality(next);
              }}
              onLost={showStills}
            />
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
