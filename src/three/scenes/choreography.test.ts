import { describe, expect, it } from "vitest";
import { STORY_LENGTH } from "@/motion/story-layout";
import { FULL_LEVEL, GLOBE_Y, START_LEVEL, storyFrame } from "./choreography";

const steps = Array.from({ length: 601 }, (_, i) => storyFrame((i / 600) * STORY_LENGTH));

describe("homepage story", () => {
  it("starts with a little oil in the bottle and nothing else", () => {
    const start = storyFrame(0);
    expect(start).toMatchObject({
      level: START_LEVEL,
      notes: [0, 0, 0],
      cap: 0,
      sizes: 0,
      routes: 0,
    });
  });

  it("only ever moves the oil up, and fills the bottle before the text leaves", () => {
    for (let i = 1; i < steps.length; i++)
      expect(steps[i].level).toBeGreaterThanOrEqual(steps[i - 1].level);
    expect(storyFrame(0.8).level).toBeCloseTo(FULL_LEVEL);
  });

  it("shows the notes in order, then blends the oil before the bottle closes", () => {
    const [top, heart, base] = storyFrame(2).notes;
    expect(top).toBeGreaterThan(heart);
    expect(heart).toBeGreaterThan(base);
    expect(storyFrame(2.6).layers).toEqual([1, 1, 1]);
    expect(storyFrame(3.35)).toMatchObject({ layers: [0, 0, 0], cap: 1 });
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
