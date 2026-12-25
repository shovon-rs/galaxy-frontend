import type { ShotName } from "../scenes/choreography";

/** Where an object sits on the canvas, in CSS pixels. */
export type Anchor = { x: number; y: number; height: number };
export type Anchors = Record<ShotName, Anchor>;

const HEADER_HEIGHT = 64;

// Share of each still image that the object fills, and where its middle is.
const inStill: Record<ShotName, { height: number; middle: number }> = {
  drop: { height: 318 / 340, middle: 165 / 340 },
  bottle: { height: 0.86, middle: 0.5 },
  notes: { height: 0.86, middle: 0.5 },
  sizes: { height: 0.8, middle: 0.48 },
  globe: { height: 0.88, middle: 0.5 },
};

function measure(story: HTMLElement, name: ShotName): Anchor {
  const still = story.querySelector<HTMLElement>(`[data-still="${name}"]`);
  const pinned = still?.closest<HTMLElement>("[data-pinned]");
  if (!still || !pinned) return { x: innerWidth / 2, y: innerHeight / 2, height: innerHeight / 2 };

  const box = still.getBoundingClientRect();
  const frame = pinned.getBoundingClientRect();
  // The first scene starts below the header; the others start at the top of the screen.
  const offset = name === "drop" ? HEADER_HEIGHT : 0;
  return {
    x: box.left + box.width / 2,
    y: box.top - frame.top + offset + box.height * inStill[name].middle,
    height: box.height * inStill[name].height,
  };
}

/** Reads the still images' positions, so the 3D objects appear exactly where they were. */
export function measureAnchors(story: HTMLElement): Anchors {
  return {
    drop: measure(story, "drop"),
    bottle: measure(story, "bottle"),
    notes: measure(story, "notes"),
    sizes: measure(story, "sizes"),
    globe: measure(story, "globe"),
  };
}
