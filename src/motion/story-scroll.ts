import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { Progress } from "./progress";

const HEADER_HEIGHT = 64;

/** Connects page scrolling to the story. Returns a function that undoes everything. */
export function startStoryScroll(story: HTMLElement, progress: Progress): () => void {
  gsap.registerPlugin(ScrollTrigger);

  // GSAP's ticker is the only clock. Two clocks cause jitter.
  const lenis = new Lenis({ autoRaf: false });
  const tick = (seconds: number) => lenis.raf(seconds * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const start = `top top+=${HEADER_HEIGHT}`;
  const context = gsap.context(() => {
    ScrollTrigger.create({
      trigger: story,
      start,
      end: "bottom bottom",
      onUpdate: (self) => progress.set(self.progress),
      onRefresh: (self) => progress.set(self.progress),
    });
    // The first text leaves before it can cross the drop.
    gsap.fromTo(
      "[data-story-leave]",
      { opacity: 1 },
      {
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: story, start, end: "+=30%", scrub: true },
      },
    );
  }, story);

  return () => {
    context.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
