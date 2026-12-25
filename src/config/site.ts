export const site = {
  name: "Galaxy Perfume",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Search engines stay blocked until this is set to "true" at launch.
  isLive: process.env.NEXT_PUBLIC_SITE_LIVE === "true",
} as const;

/** Pages in the plan that are not built yet. Remove each one when its real page exists. */
export const upcomingPages = [
  "scent-finder",
  "about",
  "how-to-use",
  "delivery-returns",
  "faq",
  "contact",
  "wholesale",
] as const;

export type UpcomingPage = (typeof upcomingPages)[number];
export type PageKey = UpcomingPage | "shop";
