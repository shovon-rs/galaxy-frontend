// What happens when, as plain numbers. No Three.js here, so it is easy to test and adjust.
// Time is counted in screens of scrolling. The scenes settle at 0, 1, 2.8, 4.6 and 5.8.

export const DROP_START = 3.6;
export const CAVITY_BOTTOM = 0.17;
export const FULL_LEVEL = 1.36;
export const BOTTLE_MIDDLE = 1.05;
export const CLOSED_HEIGHT = 2.44;
export const GLOBE_Y = 5.6;

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const span = (t: number, from: number, to: number) => clamp((t - from) / (to - from));
const smooth = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export type ShotName = "drop" | "bottle" | "notes" | "sizes" | "globe";

/** What the camera looks at in each shot, and from how far above, in degrees. */
const shots: Record<ShotName, { focusY: number; angle: number }> = {
  drop: { focusY: DROP_START, angle: 0 },
  bottle: { focusY: BOTTLE_MIDDLE, angle: 7 },
  notes: { focusY: BOTTLE_MIDDLE, angle: 5 },
  sizes: { focusY: CLOSED_HEIGHT / 2, angle: 7 },
  globe: { focusY: GLOBE_Y, angle: 0 },
};

const moves: { from: ShotName; to: ShotName; start: number; end: number }[] = [
  { from: "drop", to: "bottle", start: 0.04, end: 0.88 },
  { from: "bottle", to: "notes", start: 1.85, end: 2.7 },
  { from: "notes", to: "sizes", start: 3.65, end: 4.5 },
  { from: "sizes", to: "globe", start: 4.85, end: 5.75 },
];

export const moments = { fall: 0.11, impact: 0.95, full: 1.78 } as const;

export type StoryFrame = {
  shot: { from: ShotName; to: ShotName; mix: number };
  focusY: number;
  angle: number;
  dropY: number;
  /** Above 1 is longer and thinner. */
  dropStretch: number;
  dropSize: number;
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
  const { fall, impact, full } = moments;
  const falling = span(t, fall, impact);
  const filling = span(t, impact, full);
  const dropY = mix(DROP_START, CAVITY_BOTTOM + 0.08, falling ** 1.6);

  const move = moves.findLast(({ start }) => t >= start) ?? moves[0];
  const moved = smooth(span(t, move.start, move.end));
  const opening = move.from === "drop";
  const focusY = opening
    ? // Stay with the drop until the bottle takes over.
      mix(dropY, BOTTLE_MIDDLE, smooth(span(t, 0.31, 0.92)))
    : mix(shots[move.from].focusY, shots[move.to].focusY, moved);

  const notes: StoryFrame["notes"] = [
    smooth(span(t, 2.5, 2.8)),
    smooth(span(t, 2.85, 3.15)),
    smooth(span(t, 3.2, 3.5)),
  ];
  const separate = 1 - smooth(span(t, 3.7, 4.3));

  return {
    shot: { from: move.from, to: move.to, mix: moved },
    focusY,
    angle: mix(shots[move.from].angle, shots[move.to].angle, moved),
    dropY,
    dropStretch: 1 + 0.22 * Math.sin(Math.PI * Math.sqrt(falling)),
    dropSize: 1 - span(t, impact - 0.03, impact + 0.05),
    level: mix(CAVITY_BOTTOM, FULL_LEVEL, 1 - (1 - filling) ** 2),
    ripple: filling > 0 ? 0.016 * (1 - filling) ** 2 * Math.min(1, filling * 12) : 0,
    notes,
    layers: [notes[0] * separate, notes[1] * separate, notes[2] * separate],
    cap: smooth(span(t, 3.7, 4.35)),
    sizes: smooth(span(t, 3.95, 4.6)),
    routes: smooth(span(t, 5.35, 5.98)),
  };
}
