"use client";

import { useEffect } from "react";

const OIL = "cubic-bezier(0.16, 1, 0.3, 1)";
const STAGGER = 90;

type Entrance = { from: Keyframe; to?: Keyframe; duration: number };

/** Names for data-enter. Each says where a part of the page comes from. */
const entrances: Record<string, Entrance> = {
  // A title rises out of a line, as if printed on the page.
  title: {
    from: { opacity: 0, transform: "translateY(60%)", clipPath: "inset(0 0 100% 0)" },
    to: { opacity: 1, transform: "none", clipPath: "inset(0 0 -20% 0)" },
    duration: 1000,
  },
  rise: { from: { opacity: 0, transform: "translateY(1.75rem)" }, duration: 800 },
  card: { from: { opacity: 0, transform: "translateY(2.5rem) scale(0.95)" }, duration: 900 },
  start: { from: { opacity: 0, transform: "translateX(-2.5rem)" }, duration: 900 },
  end: { from: { opacity: 0, transform: "translateX(2.5rem)" }, duration: 900 },
  // For anything with a button in it: a button that moves under a finger misses the press.
  fade: { from: { opacity: 0 }, duration: 1200 },
  // For a picture inside a frame that hides what is outside.
  picture: { from: { transform: "scale(1.18)" }, duration: 1600 },
};

/** A line drawing is drawn by hand. Its path must have pathLength="1". */
const draw: Entrance = {
  from: { strokeDasharray: "1 1", strokeDashoffset: 1 },
  to: { strokeDasharray: "1 1", strokeDashoffset: 0 },
  duration: 1600,
};

function play(element: HTMLElement, order: number) {
  const name = element.dataset.enter ?? "";
  // Set from right to left, the start is on the other side.
  const mirrored = getComputedStyle(element).direction === "rtl";
  const side = mirrored && (name === "start" ? "end" : name === "end" ? "start" : undefined);
  const { from, to = {}, duration } = name === "draw" ? draw : entrances[side || name];
  const target = name === "draw" ? element.querySelector("path") : element;
  target?.animate([from, to], {
    duration,
    delay: order * STAGGER,
    easing: name === "draw" ? "ease-in-out" : OIL,
    fill: "backwards",
  });
}

/**
 * Lets every part marked with data-enter come in when it is scrolled into view.
 * Rendered on every page after its parts, and again after a list that is made in the browser.
 * Each part plays only once. Only parts below the screen are hidden first, and only here: without
 * JavaScript, or with reduced motion, the page is simply complete.
 */
export function Entrances() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = [...document.querySelectorAll<HTMLElement>("[data-enter]")].filter(
      (element) => element.getBoundingClientRect().top > innerHeight,
    );

    const show = (element: HTMLElement, order = 0) => {
      if (!element.hasAttribute("data-waiting")) return;
      element.removeAttribute("data-waiting");
      observer.unobserve(element);
      play(element, order);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Parts of one kind that arrive together follow each other.
        const orders = new Map<string | undefined, number>();
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue;
          const order = orders.get(target.dataset.enter) ?? 0;
          orders.set(target.dataset.enter, order + 1);
          show(target, order);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    // Someone using the keyboard must never land on a part that cannot be seen.
    const showFocused = ({ target }: FocusEvent) => {
      let part = (target as Element).closest<HTMLElement>("[data-waiting]");
      for (; part; part = part.parentElement?.closest<HTMLElement>("[data-waiting]") ?? null)
        show(part);
    };

    for (const element of waiting) {
      element.setAttribute("data-waiting", "");
      observer.observe(element);
    }
    document.addEventListener("focusin", showFocused);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", showFocused);
      for (const element of waiting) element.removeAttribute("data-waiting");
    };
  }, []);

  return null;
}
