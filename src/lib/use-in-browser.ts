"use client";

import { useSyncExternalStore } from "react";

const nothingToWatch = () => () => {};

/** False in the pre-built page, where the shopper's saved cart is not known yet. */
export function useInBrowser(): boolean {
  return useSyncExternalStore(
    nothingToWatch,
    () => true,
    () => false,
  );
}
