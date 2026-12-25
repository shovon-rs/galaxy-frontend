import { describe, expect, it } from "vitest";
import { STORY_LENGTH } from "@/motion/story-layout";
import { CAVITY_BOTTOM, FULL_LEVEL, GLOBE_Y, moments, storyFrame } from "./choreography";

const steps = Array.from({ length: 601 }, (_, i) => storyFrame((i / 600) * STORY_LENGTH));

describe("homepage story", () => {
  it("starts with a whole drop, an empty bottle and nothing else", () => {
    const start = storyFrame(0);
    expect(start).toMatchObject({ dropSize: 1, dropStretch: 1, level: CAVITY_BOTTOM });
    expect(start).toMatchObject({ notes: [0, 0, 0], cap: 0, sizes: 0, routes: 0 });
  });

  it("only ever moves the drop down and the oil up", () => {
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i].dropY).toBeLessThanOrEqual(steps[i - 1].dropY);
      expect(steps[i].level).toBeGreaterThanOrEqual(steps[i - 1].level);
    }
  });

  it("fills only after the drop lands, and before the text leaves", () => {
    expect(storyFrame(moments.impact - 0.01).level).toBe(CAVITY_BOTTOM);
    expect(storyFrame(1.8).level).toBeCloseTo(FULL_LEVEL);
  });

  it("keeps the falling drop near the middle of the view", () => {
    for (const step of steps.filter((s) => s.dropSize > 0))
      expect(Math.abs(step.dropY - step.focusY)).toBeLessThan(0.95);
  });

  it("shows the notes in order, then blends the oil before the bottle closes", () => {
    const [top, heart, base] = storyFrame(3).notes;
    expect(top).toBeGreaterThan(heart);
    expect(heart).toBeGreaterThan(base);
    expect(storyFrame(3.6).layers).toEqual([1, 1, 1]);
    expect(storyFrame(4.35)).toMatchObject({ layers: [0, 0, 0], cap: 1 });
  });

  it("never jumps between two frames", () => {
    for (let i = 1; i < steps.length; i++) {
      expect(Math.abs(steps[i].focusY - steps[i - 1].focusY)).toBeLessThan(0.2);
      expect(Math.abs(steps[i].angle - steps[i - 1].angle)).toBeLessThan(0.5);
    }
  });

  it("ends on the globe with every route drawn", () => {
    expect(storyFrame(STORY_LENGTH)).toMatchObject({
      shot: { to: "globe", mix: 1 },
      focusY: GLOBE_Y,
      routes: 1,
    });
  });
});
