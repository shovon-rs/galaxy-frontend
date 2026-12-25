import { expect, it } from "vitest";
import { sceneStarts, STORY_LENGTH, storyTime } from "./story-layout";

it("matches planned scenes one to one", () => {
  const positions = sceneStarts.map((start) => start * 800);
  expect(storyTime(0, positions)).toBe(0);
  expect(storyTime(800 * 2.3, positions)).toBeCloseTo(2.3);
  expect(storyTime(99_999, positions)).toBe(STORY_LENGTH);
});

it("stays in step when a scene is taller than planned", () => {
  const positions = sceneStarts.map((start, i) => start * 800 + (i > 1 ? 300 : 0));
  expect(storyTime(positions[2], positions)).toBeCloseTo(sceneStarts[2]);
});
