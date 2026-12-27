"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SectionHeading } from "./section-heading";

type SlidingRowProps = {
  title: string;
  /** Sets the width of the items, such as "auto-cols-[70%]". */
  className: string;
  /** List items. */
  children: ReactNode;
};

/** A row that slides sideways. Arrows appear when some items do not fit, except on
 * phones, where people swipe. */
export function SlidingRow({ title, className, children }: SlidingRowProps) {
  const t = useTranslations("Home");
  const row = useRef<HTMLUListElement>(null);
  const [room, setRoom] = useState({ before: false, after: false });

  useEffect(() => {
    const element = row.current;
    if (!element) return;
    const measure = () => {
      // Counted from the start in both reading directions.
      const passed = Math.abs(element.scrollLeft);
      const left = element.scrollWidth - element.clientWidth - passed;
      setRoom({ before: passed > 4, after: left > 4 });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    element.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", measure);
    };
  }, []);

  const slide = (direction: 1 | -1) => {
    const element = row.current;
    if (!element) return;
    const forward = getComputedStyle(element).direction === "rtl" ? -1 : 1;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({
      left: direction * forward * element.clientWidth * 0.8,
      behavior: calm ? "instant" : "smooth",
    });
  };

  return (
    <>
      <SectionHeading title={title}>
        {(room.before || room.after) && (
          <div className="hidden gap-2 sm:flex">
            {([-1, 1] as const).map((direction) => (
              <button
                key={direction}
                type="button"
                onClick={() => slide(direction)}
                // Not "disabled": a button that turns off while pressed would lose the focus.
                aria-disabled={direction === 1 ? !room.after : !room.before}
                aria-label={`${t(direction === 1 ? "next" : "previous")}: ${title}`}
                className="grid size-12 place-items-center rounded-full border border-control transition-colors duration-300 hover:border-gold hover:text-gold-bright aria-disabled:border-line aria-disabled:text-control"
              >
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  className={cn(
                    "size-4",
                    direction === 1 ? "rtl:-scale-x-100" : "-scale-x-100 rtl:scale-x-100",
                  )}
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M6 3l5 5-5 5" strokeWidth="1.5" />
                </svg>
              </button>
            ))}
          </div>
        )}
      </SectionHeading>
      <ul
        ref={row}
        // Lets keyboard users slide the row, even when nothing inside it can take the focus.
        tabIndex={0}
        aria-label={title}
        className={cn(
          "relative grid snap-x snap-mandatory grid-flow-col gap-3 overflow-x-auto overflow-y-hidden [scrollbar-width:none] sm:gap-4 lg:gap-6 *:snap-start",
          className,
        )}
      >
        {children}
      </ul>
    </>
  );
}
