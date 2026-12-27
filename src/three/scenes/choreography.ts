// What happens when, as plain numbers. No Three.js here, so it is easy to test and adjust.
// Time is counted in screens of scrolling. The scenes settle at 0, 1.8, 3.6 and 4.8.

export const CAVITY_BOTTOM = 0.17;
export const FULL_LEVEL = 1.36;
/** The bottle already holds some oil when it comes into view. */
export const START_LEVEL = 0.45;
export const BOTTLE_MIDDLE = 1.05;
export const CLOSED_HEIGHT = 2.44;
export const GLOBE_Y = 5.6;

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const span = (t: number, from: number, to: number) => clamp((t - from) / (to - from));
const smooth = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export type ShotName = "bottle" | "notes" | "sizes" | "globe";

/** What the camera looks at in each shot, and from how far above, in degrees. */
const shots: Record<ShotName, { focusY: number; angle: number }> = {
  bottle: { focusY: BOTTLE_MIDDLE, angle: 7 },
  notes: { focusY: BOTTLE_MIDDLE, angle: 5 },
  sizes: { focusY: CLOSED_HEIGHT / 2, angle: 7 },
  globe: { focusY: GLOBE_Y, angle: 0 },
};

const moves: { from: ShotName; to: ShotName; start: number; end: number }[] = [
  { from: "bottle", to: "notes", start: 0.85, end: 1.7 },
  { from: "notes", to: "sizes", start: 2.65, end: 3.5 },
  { from: "sizes", to: "globe", start: 3.85, end: 4.75 },
];

export const moments = { pour: 0.02, full: 0.78 } as const;

export type StoryFrame = {
  shot: { from: ShotName; to: ShotName; mix: number };
  focusY: number;
  angle: number;
  level: number;
  ripple: number;
  /** How far the top, heart and base notes have appeared. */
  notes: [number, number, number];
  /** How strongly the oil shows those three layers. */
  layers: [number, number, number];
  /** 0 is far above the bottle, 1 is closed. */
  cap: number;
  /** 0 hides the other sizes behind the first bottle, 1 stands them beside it. */
  sizes: number;
  routes: number;
};

export function storyFrame(t: number): StoryFrame {
  const filling = span(t, moments.pour, moments.full);

  const move = moves.findLast(({ start }) => t >= start) ?? moves[0];
  const moved = smooth(span(t, move.start, move.end));

  const notes: StoryFrame["notes"] = [
    smooth(span(t, 1.5, 1.8)),
    smooth(span(t, 1.85, 2.15)),
    smooth(span(t, 2.2, 2.5)),
  ];
  const separate = 1 - smooth(span(t, 2.7, 3.3));

  return {
    shot: { from: move.from, to: move.to, mix: moved },
    focusY: mix(shots[move.from].focusY, shots[move.to].focusY, moved),
    angle: mix(shots[move.from].angle, shots[move.to].angle, moved),
    level: mix(START_LEVEL, FULL_LEVEL, 1 - (1 - filling) ** 2),
    ripple: filling > 0 ? 0.016 * (1 - filling) ** 2 * Math.min(1, filling * 12) : 0,
    notes,
    layers: [notes[0] * separate, notes[1] * separate, notes[2] * separate],
    cap: smooth(span(t, 2.7, 3.35)),
    sizes: smooth(span(t, 2.95, 3.6)),
    routes: smooth(span(t, 4.35, 4.98)),
  };
}
