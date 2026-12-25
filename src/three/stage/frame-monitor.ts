const SAMPLE = 45;
const TOO_SLOW_MS = 1000 / 26;

/** Watches the frame rate while the scene moves and reports once if it stays too low. */
export class FrameMonitor {
  private times: number[] = [];
  private wasMoving = false;
  private reported = false;

  constructor(private readonly onSlow: () => void) {}

  record(deltaSeconds: number, moving: boolean): void {
    // The first frame after a pause includes the pause itself, so it is not counted.
    if (this.wasMoving && !this.reported) this.times.push(deltaSeconds * 1000);
    this.wasMoving = moving;
    if (this.times.length < SAMPLE) return;

    const middle = this.times.sort((a, b) => a - b)[Math.floor(SAMPLE / 2)];
    this.times = [];
    if (middle > TOO_SLOW_MS) {
      this.reported = true;
      this.onSlow();
    }
  }
}
