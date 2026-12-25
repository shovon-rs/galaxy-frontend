/**
 * Story time, from 0 to STORY_LENGTH. A plain object, not React state:
 * it changes on every frame, and updating React that often would stutter.
 */
export type Progress = {
  readonly value: number;
  set: (value: number) => void;
  subscribe: (listener: () => void) => () => void;
};

export function createProgress(): Progress {
  const listeners = new Set<() => void>();
  let value = 0;
  return {
    get value() {
      return value;
    },
    set(next) {
      if (next === value) return;
      value = next;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
