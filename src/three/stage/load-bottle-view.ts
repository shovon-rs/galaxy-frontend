"use client";

/**
 * Downloads the 3D bottle. Call it only when a shopper asks for it.
 * It needs its own client file: imported from a server file, the 3D would load with every page.
 */
export const loadBottleView = () => import("./bottle-view-canvas").then((module) => module.default);
