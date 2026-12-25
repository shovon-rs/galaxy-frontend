// What happens when, as plain numbers. No Three.js here, so it is easy to test and adjust.

export const DROP_START = 3.6;
export const CAVITY_BOTTOM = 0.17;
export const FULL_LEVEL = 1.36;
export const BOTTLE_MIDDLE = 1.05;

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const span = (p: number, from: number, to: number) => clamp((p - from) / (to - from));
const smooth = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Scroll progress at each moment of the story. */
export const moments = { fall: 0.05, impact: 0.44, full: 0.92 } as const;

export type StoryFrame = {
  /** 0 is close to the drop, 1 is far enough to show the whole bottle. */
  camera: number;
  /** Height the camera looks at. It stays with the drop until the bottle takes over. */
  focusY: number;
  dropY: number;
  /** Above 1 is longer and thinner. */
  dropStretch: number;
  dropSize: number;
  level: number;
  ripple: number;
};

export function storyFrame(progress: number): StoryFrame {
  const { fall, impact, full } = moments;
  const falling = span(progress, fall, impact);
  const filling = span(progress, impact, full);

  const dropY = mix(DROP_START, CAVITY_BOTTOM + 0.08, falling ** 1.6);

  return {
    camera: smooth(span(progress, 0.02, 0.4)),
    focusY: mix(dropY, BOTTLE_MIDDLE, smooth(span(progress, 0.14, 0.42))),
    dropY,
    dropStretch: 1 + 0.22 * Math.sin(Math.PI * Math.sqrt(falling)),
    dropSize: 1 - span(progress, impact - 0.015, impact + 0.02),
    level: mix(CAVITY_BOTTOM, FULL_LEVEL, 1 - (1 - filling) ** 2),
    ripple: filling > 0 ? 0.016 * (1 - filling) ** 2 * Math.min(1, filling * 12) : 0,
  };
}
