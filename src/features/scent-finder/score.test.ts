import { describe, expect, it } from "vitest";
import { productRepository } from "@/data/repositories";
import { audiences, moods, strengths } from "@/data/schemas/product";
import { characters, matchOils } from "./score";

const products = await productRepository.listSummaries();

describe("scent finder", () => {
  it("puts the oil that fits every answer first, with its reasons", () => {
    const [best] = matchOils(
      { mood: "evening", character: "deep", strength: "strong", audience: "men" },
      products,
    );
    expect(best.product.name).toBe("Night Oud");
    expect(best.reasons).toEqual(["character", "mood", "strength"]);
  });

  it("always suggests something in stock, whatever the answers", () => {
    for (const mood of moods)
      for (const character of characters)
        for (const strength of strengths)
          for (const audience of [...audiences.filter((a) => a !== "unisex"), "any"] as const) {
            const matches = matchOils({ mood, character, strength, audience }, products);
            expect(matches.length).toBeGreaterThan(0);
            expect(matches.map(({ product }) => product.name)).not.toContain("Green Fig");
          }
  });
});
