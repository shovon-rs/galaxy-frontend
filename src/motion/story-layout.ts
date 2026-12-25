/** Height of each homepage scene, in screens. The first screen of each is its entrance. */
export const sceneHeights = { hero: 1, quality: 1.8, notes: 1.8, sizes: 1.2, globe: 1.2 } as const;

export type SceneName = keyof typeof sceneHeights;

export const sceneNames = Object.keys(sceneHeights) as SceneName[];

/** The moment each scene settles in place, counted in screens of scrolling, plus the end. */
export const sceneStarts: number[] = sceneNames.reduce<number[]>(
  (starts, name) => [...starts, starts[starts.length - 1] + sceneHeights[name]],
  [0],
);
sceneStarts[sceneStarts.length - 1] -= 1; // the last scene leaves together with the 3D

export const STORY_LENGTH = sceneStarts[sceneStarts.length - 1];

/**
 * Turns a scroll position into story time. Scenes can be taller than planned on small
 * screens, so this uses their real positions and keeps text and 3D together.
 */
export function storyTime(scroll: number, positions: number[]): number {
  if (scroll <= positions[0]) return 0;
  for (let i = 1; i < positions.length; i++) {
    if (scroll <= positions[i]) {
      const share = (scroll - positions[i - 1]) / Math.max(1, positions[i] - positions[i - 1]);
      return sceneStarts[i - 1] + share * (sceneStarts[i] - sceneStarts[i - 1]);
    }
  }
  return STORY_LENGTH;
}
