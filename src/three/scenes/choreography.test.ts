import { describe, expect, it } from "vitest";
import { CAVITY_BOTTOM, DROP_START, FULL_LEVEL, moments, storyFrame } from "./choreography";

const steps = Array.from({ length: 201 }, (_, i) => storyFrame(i / 200));

describe("opening story", () => {
  it("starts with a still, whole drop and an empty bottle", () => {
    expect(storyFrame(0)).toEqual({
      camera: 0,
      focusY: DROP_START,
      dropY: DROP_START,
      dropStretch: 1,
      dropSize: 1,
      level: CAVITY_BOTTOM,
      ripple: 0,
    });
  });

  it("ends with a full, calm bottle and no drop", () => {
    const end = storyFrame(1);
    expect(end.level).toBeCloseTo(FULL_LEVEL);
    expect(end.ripple).toBe(0);
    expect(end.dropSize).toBe(0);
    expect(end.camera).toBe(1);
  });

  it("only ever moves the drop down and the oil up", () => {
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i].dropY).toBeLessThanOrEqual(steps[i - 1].dropY);
      expect(steps[i].level).toBeGreaterThanOrEqual(steps[i - 1].level);
    }
  });

  it("keeps the falling drop near the middle of the view", () => {
    for (const step of steps) expect(Math.abs(step.dropY - step.focusY)).toBeLessThan(0.95);
  });

  it("does not fill the bottle before the drop lands", () => {
    expect(storyFrame(moments.impact - 0.01).level).toBe(CAVITY_BOTTOM);
  });
});
