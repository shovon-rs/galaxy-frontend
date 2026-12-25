"use client";

import type { ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";

/** Leaves only the logo in the header at checkout, so nothing distracts from the order. */
export function HeaderLinks({ children }: { children: ReactNode }) {
  return usePathname() === "/checkout" ? null : children;
}
