/**
 * By default the canvas waits for a pause in scrolling before it measures itself, and it draws
 * nothing until then. Someone who scrolls without stopping would never see the 3D start.
 */
export const MEASURE_AT_ONCE = { scroll: false, debounce: 0 };
