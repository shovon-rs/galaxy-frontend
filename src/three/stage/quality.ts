export type Quality = "high" | "medium" | "static";

const levels: Quality[] = ["high", "medium", "static"];

export type DeviceFacts = {
  reducedMotion: boolean;
  saveData: boolean;
  webgl: boolean;
  memoryGb?: number;
  cores?: number;
  finePointer: boolean;
};

export function chooseQuality(device: DeviceFacts): Quality {
  if (device.reducedMotion || device.saveData || !device.webgl) return "static";
  if (device.memoryGb !== undefined && device.memoryGb <= 2) return "static";
  return device.finePointer && (device.cores ?? 0) >= 8 ? "high" : "medium";
}

export function lowerQuality(quality: Quality): Quality {
  return quality === "high" ? "medium" : "static";
}

/** Add ?quality=high, medium or static to the address to force a level while testing. */
export function qualityFromAddress(search: string): Quality | undefined {
  const requested = new URLSearchParams(search).get("quality");
  return levels.find((level) => level === requested);
}

function hasFastWebgl(): boolean {
  const context = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return context !== null;
}

export function detectQuality(): Quality {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Reduced motion is the visitor's own choice, so a test address never overrides it.
  if (reducedMotion) return "static";
  const forced = qualityFromAddress(location.search);
  if (forced) return forced;

  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  return chooseQuality({
    reducedMotion,
    saveData: device.connection?.saveData ?? false,
    webgl: hasFastWebgl(),
    memoryGb: device.deviceMemory,
    cores: device.hardwareConcurrency,
    finePointer: matchMedia("(pointer: fine)").matches,
  });
}
