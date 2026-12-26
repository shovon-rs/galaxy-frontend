"use client";

import { useTranslations } from "next-intl";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type PointerEvent,
  type ReactNode,
} from "react";
import { Button } from "@/components/button";
import { cn } from "@/lib/cn";
import { detectViewerQuality, loadBottleView, type BottleViewProps, type Quality } from "@/three";

const MOST_TILT = 16;

type Viewer = { View: ComponentType<BottleViewProps>; quality: Quality; still: boolean };
type BottleViewerProps = {
  colour: string;
  /** The product photo. It stays in place, and returns if the 3D cannot run. */
  children: ReactNode;
};

export function BottleViewer({ colour, children }: BottleViewerProps) {
  const t = useTranslations("Viewer");
  const [viewer, setViewer] = useState<Viewer>();
  const [status, setStatus] = useState<"photo" | "loading" | "ready" | "failed">("photo");
  const [tilt, setTilt] = useState(0);
  const [open, setOpen] = useState(false);
  const [fromAbove, setFromAbove] = useState(false);
  const drag = useRef<{ x: number; tilt: number }>(undefined);
  const request = useRef(0);
  const opener = useRef<HTMLButtonElement>(null);
  const firstControl = useRef<HTMLInputElement>(null);

  const close = useCallback((next: "photo" | "failed") => {
    request.current++;
    setViewer(undefined);
    setStatus(next);
    setTilt(0);
    setOpen(false);
    setFromAbove(false);
  }, []);

  // Next.js hides the previous page instead of removing it, so free the graphics memory here.
  useEffect(() => () => close("photo"), [close]);

  useEffect(() => {
    if (status === "ready") firstControl.current?.focus({ preventScroll: true });
  }, [status]);

  const start = async () => {
    const quality = detectViewerQuality();
    if (quality === "static") return setStatus("failed");
    setStatus("loading");
    const current = ++request.current;
    try {
      const View = await loadBottleView();
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (current === request.current) setViewer({ View, quality, still });
    } catch {
      if (current === request.current) setStatus("failed");
    }
  };

  const showReady = useCallback(() => setStatus("ready"), []);
  const showFailed = useCallback(() => close("failed"), [close]);
  const useLighterGlass = useCallback(
    () => setViewer((current) => current && { ...current, quality: "medium" }),
    [],
  );

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const moved = (event.clientX - drag.current.x) / event.currentTarget.clientWidth;
    const next = drag.current.tilt + moved * MOST_TILT * 3;
    setTilt(Math.min(MOST_TILT, Math.max(-MOST_TILT, next)));
  };
  const endDrag = () => {
    drag.current = undefined;
  };

  const ready = status === "ready";

  return (
    <div className="wide:sticky wide:top-20" data-viewer={status}>
      <div className="relative mx-auto aspect-4/5 h-[46svh] max-w-full overflow-hidden rounded-3xl border border-line wide:h-[calc(100svh-14rem)] flat:h-[calc(100svh-9rem)]">
        {children}
        {viewer && (
          <div
            aria-hidden="true"
            // Sideways movement tilts the bottle. Up and down still scrolls the page.
            className={cn(
              "absolute inset-0 cursor-grab touch-pan-y transition-opacity duration-300 select-none active:cursor-grabbing",
              !ready && "opacity-0",
            )}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              drag.current = { x: event.clientX, tilt };
            }}
            onPointerMove={move}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <viewer.View
              colour={colour}
              quality={viewer.quality}
              still={viewer.still}
              tilt={tilt}
              open={open}
              fromAbove={fromAbove}
              onReady={showReady}
              onSlow={useLighterGlass}
              onLost={showFailed}
            />
          </div>
        )}
      </div>

      <div className="flex min-h-24 flex-col items-center justify-start text-small">
        {ready ? (
          <>
            <label className="flex min-h-11 items-center gap-3">
              {t("tilt")}
              <input
                ref={firstControl}
                type="range"
                dir="ltr"
                min={-MOST_TILT}
                max={MOST_TILT}
                step={1}
                value={Math.round(tilt)}
                aria-valuetext={t("degrees", { degrees: Math.round(tilt) })}
                onChange={(event) => setTilt(event.currentTarget.valueAsNumber)}
                className="h-11 w-40 accent-gold"
              />
            </label>
            <div className="flex flex-wrap justify-center gap-x-5">
              <Button variant="text" onClick={() => setOpen(!open)}>
                {open ? t("closeCap") : t("openCap")}
              </Button>
              <Button variant="text" onClick={() => setFromAbove(!fromAbove)}>
                {fromAbove ? t("front") : t("above")}
              </Button>
              <Button
                variant="text"
                onClick={() => {
                  close("photo");
                  requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
                }}
              >
                {t("photo")}
              </Button>
            </div>
          </>
        ) : (
          <Button
            ref={opener}
            variant="text"
            onClick={start}
            loadingText={status === "loading" ? t("loading") : undefined}
          >
            {t("open")}
          </Button>
        )}
        <p role="status">{status === "failed" && t("failed")}</p>
      </div>
    </div>
  );
}
