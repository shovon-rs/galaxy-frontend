import { describe, expect, it, vi } from "vitest";
import { FrameMonitor } from "./frame-monitor";
import { chooseQuality, lowerQuality, qualityFromAddress } from "./quality";

const desktop = {
  reducedMotion: false,
  saveData: false,
  webgl: true,
  memoryGb: 8,
  cores: 12,
  finePointer: true,
};

describe("quality levels", () => {
  it("gives capable desktops high quality and phones medium", () => {
    expect(chooseQuality(desktop)).toBe("high");
    expect(chooseQuality({ ...desktop, finePointer: false })).toBe("medium");
    expect(chooseQuality({ ...desktop, memoryGb: undefined, cores: undefined })).toBe("medium");
  });

  it.each([{ reducedMotion: true }, { saveData: true }, { webgl: false }, { memoryGb: 2 }])(
    "shows still images for %o",
    (fact) => expect(chooseQuality({ ...desktop, ...fact })).toBe("static"),
  );

  it("steps down one level at a time and reads the test address", () => {
    expect(lowerQuality("high")).toBe("medium");
    expect(lowerQuality("medium")).toBe("static");
    expect(qualityFromAddress("?quality=high")).toBe("high");
    expect(qualityFromAddress("?quality=ultra")).toBeUndefined();
  });
});

describe("frame monitor", () => {
  const run = (seconds: number, moving = true) => {
    const onSlow = vi.fn();
    const monitor = new FrameMonitor(onSlow);
    for (let i = 0; i < 200; i++) monitor.record(seconds, moving);
    return onSlow;
  };

  it("reports a slow device once", () => expect(run(1 / 15)).toHaveBeenCalledTimes(1));
  it("accepts 30 frames a second", () => expect(run(1 / 30)).not.toHaveBeenCalled());
  it("ignores pauses", () => expect(run(2, false)).not.toHaveBeenCalled());
});
