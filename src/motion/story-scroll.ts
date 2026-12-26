import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { Progress } from "./progress";
import { storyTime } from "./story-layout";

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

  let positions: number[] = [];
  const measure = () => {
    const top = story.getBoundingClientRect().top + scrollY - HEADER_HEIGHT;
    const scenes = [...story.querySelectorAll<HTMLElement>("[data-scene]")];
    positions = scenes.map((scene, i) => {
      const start = scene.getBoundingClientRect().top + scrollY;
      return i === 0 ? top : start;
    });
    positions.push(top + HEADER_HEIGHT + story.offsetHeight - innerHeight);
  };
  const follow = () => progress.set(storyTime(scrollY, positions));

  // GSAP refreshes a moment later. Without positions the story would jump to its end.
  measure();

  const context = gsap.context(() => {
    ScrollTrigger.create({
      trigger: story,
      start: "top bottom",
      end: "bottom top",
      onUpdate: follow,
      onRefresh: () => {
        measure();
        follow();
      },
    });
    // Each text leaves before it can cross the object above it.
    gsap.utils.toArray<HTMLElement>("[data-story-leave]").forEach((text) => {
      gsap.fromTo(
        text,
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: text.closest("[data-scene]"),
            start: "bottom bottom",
            end: "+=28%",
            scrub: true,
          },
        },
      );
    });
  }, story);

  return () => {
    context.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
