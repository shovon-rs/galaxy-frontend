import type { moods, ProductSummary, ScentFamily, strengths } from "@/data/schemas/product";

export const characters = ["fresh", "soft", "warm", "deep"] as const;

const familiesFor: Record<(typeof characters)[number], ScentFamily[]> = {
  fresh: ["fresh", "citrus"],
  soft: ["musk", "floral"],
  warm: ["amber", "gourmand", "woody"],
  deep: ["oud", "woody", "amber"],
};

export type Answers = {
  mood: (typeof moods)[number];
  character: (typeof characters)[number];
  strength: (typeof strengths)[number];
  audience: "women" | "men" | "any";
};

export type Reason = "character" | "mood" | "strength";
export type Match = { product: ProductSummary; score: number; reasons: Reason[] };

/** Adds points for each answer that fits and returns the best three oils in stock, with the reasons. */
export function matchOils(answers: Answers, products: ProductSummary[], count = 3): Match[] {
  return products
    .filter((product) => product.variants.some((variant) => variant.available))
    .filter(
      ({ audience }) =>
        answers.audience === "any" || audience === "unisex" || audience === answers.audience,
    )
    .map((product) => {
      const place = familiesFor[answers.character].indexOf(product.family);
      const reasons: Reason[] = [];
      let score = 0;
      if (place >= 0) {
        score += 5 - place;
        reasons.push("character");
      }
      if (product.moods.includes(answers.mood)) {
        score += 3;
        reasons.push("mood");
      }
      if (product.strength === answers.strength) {
        score += 2;
        reasons.push("strength");
      }
      return { product, score, reasons };
    })
    .filter(({ score }) => score > 0)
    .toSorted((a, b) => b.score - a.score)
    .slice(0, count);
}
