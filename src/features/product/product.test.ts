import { describe, expect, it } from "vitest";
import { productRepository } from "@/data/repositories";
import { productListSchema } from "@/data/schemas/product";
import { findSimilar } from "./similar";
import { productStructuredData } from "./structured-data";

const summaries = await productRepository.listSummaries();
const rose = (await productRepository.getBySlug("smoked-rose"))!;

describe("product data", () => {
  it("rejects two products with the same address or code", () => {
    expect(productListSchema.safeParse([rose, { ...rose, id: "other" }]).success).toBe(false);
  });

  it("finds nothing for an unknown address", async () => {
    expect(await productRepository.getBySlug("no-such-oil")).toBeNull();
  });
});

describe("similar oils", () => {
  it("suggests three others that are in stock", () => {
    const similar = findSimilar(rose, summaries);
    expect(similar).toHaveLength(3);
    expect(similar.map((p) => p.slug)).not.toContain("smoked-rose");
    expect(similar.map((p) => p.slug)).not.toContain("green-fig");
    expect(similar.map((p) => p.family)).toContain("floral");
  });
});

describe("search engine data", () => {
  it("leaves out samples and escapes real products", () => {
    expect(productStructuredData(rose, "https://example.com")).toBeNull();
    const real = { ...rose, isPlaceholder: false, summary: "</script>" };
    const data = productStructuredData(real, "https://example.com")!;
    expect(data).not.toContain("</script>");
    expect(JSON.parse(data).offers[0]).toMatchObject({ price: "55.00", priceCurrency: "AED" });
  });
});
