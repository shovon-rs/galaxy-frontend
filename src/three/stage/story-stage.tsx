"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { detectQuality, lowerQuality, type Quality } from "./quality";

const StoryCanvas = dynamic(() => import("./story-canvas"), { ssr: false });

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
    const begin = () => setQuality(detectQuality());
    // Safari has no requestIdleCallback.
    const hasIdle = "requestIdleCallback" in window;
    const waiting = hasIdle
      ? requestIdleCallback(begin, { timeout: 2000 })
      : setTimeout(begin, 600);

    return () => {
      if (hasIdle) cancelIdleCallback(waiting as number);
      else clearTimeout(waiting);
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
          className="pointer-events-none absolute inset-x-0 -top-16 bottom-0 -z-10"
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
