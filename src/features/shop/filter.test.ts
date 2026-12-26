import { describe, expect, it } from "vitest";
import { productRepository } from "@/data/repositories";
import {
  applyFilters,
  createSearch,
  isAvailable,
  lowestPrice,
  readFilters,
  writeFilters,
} from "./filter";

const products = await productRepository.listSummaries();
const search = createSearch(products);
const find = (address: string) =>
  applyFilters(search, readFilters(new URLSearchParams(address))).map(({ name }) => name);

describe("shop filters", () => {
  it("shows every oil without filters, with out-of-stock oils last", () => {
    const names = find("");
    expect(names).toHaveLength(products.length);
    expect(names.at(-1)).toBe("Green Fig");
  });

  it("finds names, notes and codes, even with typing mistakes", () => {
    expect(find("q=safron")[0]).toBe("Smoked Rose");
    expect(find("q=vanila")).toContain("Vanilla Husk");
    expect(find("q=neroli")).toEqual(["Bitter Orange"]);
    expect(find("q=GP-0006")[0]).toBe("Night Oud");
    expect(find("q=zzzzzz")).toEqual([]);
  });

  it("combines filters and includes oils for everyone", () => {
    expect(find("family=woody&for=women")).toEqual(["Sandal Road"]);
    expect(find("family=oud&mood=summer")).toEqual([]);
  });

  it("sorts by the lowest price in stock", () => {
    const prices = applyFilters(search, readFilters(new URLSearchParams("sort=price-up")))
      .filter(isAvailable)
      .map(lowestPrice);
    expect(prices).toEqual(prices.toSorted((a, b) => a - b));
  });

  it("keeps filters in the address and ignores unknown values", () => {
    const address = "q=rose&family=floral&for=women&mood=evening&sort=name";
    expect(writeFilters(readFilters(new URLSearchParams(address)))).toBe(address);
    expect(writeFilters(readFilters(new URLSearchParams("family=xyz&sort=1")))).toBe("");
  });
});
