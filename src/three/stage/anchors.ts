/** Where an object sits on the canvas, in CSS pixels. */
export type Anchor = { x: number; y: number; height: number };
export type Anchors = { drop: Anchor; bottle: Anchor };

// Share of each still image that the object fills, and where its middle is.
const DROP_IN_STILL = { height: 318 / 340, middle: 165 / 340 };
const BOTTLE_IN_STILL = { height: 0.86, middle: 0.5 };

const HEADER_HEIGHT = 64;

function measure(
  container: HTMLElement,
  name: "drop" | "bottle",
  inStill: typeof DROP_IN_STILL,
  offset: number,
): Anchor {
  const still = container.querySelector<HTMLElement>(`[data-still="${name}"]`);
  const pinned = still?.closest<HTMLElement>("[data-pinned]");
  if (!still || !pinned) return { x: innerWidth / 2, y: innerHeight / 2, height: innerHeight / 2 };

  const box = still.getBoundingClientRect();
  const frame = pinned.getBoundingClientRect();
  return {
    x: box.left + box.width / 2,
    y: box.top - frame.top + offset + box.height * inStill.middle,
    height: box.height * inStill.height,
  };
}

/** Reads the still images' positions, so the 3D objects appear exactly where they were. */
export function measureAnchors(story: HTMLElement): Anchors {
  return {
    drop: measure(story, "drop", DROP_IN_STILL, HEADER_HEIGHT),
    bottle: measure(story, "bottle", BOTTLE_IN_STILL, 0),
  };
}
