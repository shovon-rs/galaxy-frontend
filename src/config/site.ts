export const site = {
  name: "Galaxy Perfume",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  // Search engines stay blocked until this is set to "true" at launch.
  isLive: process.env.NEXT_PUBLIC_SITE_LIVE === "true",
} as const;

/** Pages made only of text. Their words are in messages, under "Content". */
export const contentPages = ["about", "how-to-use", "delivery-returns", "faq"] as const;
export const legalPages = ["privacy", "terms", "trademarks"] as const;

export type ContentPage = (typeof contentPages)[number];
export type LegalPage = (typeof legalPages)[number];

/** Text the client or a lawyer still has to approve. Remove a page from here once it is approved. */
export const draftPages: readonly (ContentPage | LegalPage)[] = [
  "delivery-returns",
  "privacy",
  "terms",
  "trademarks",
];
