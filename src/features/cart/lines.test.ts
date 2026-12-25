import { expect, it } from "vitest";
import { productRepository } from "@/data/repositories";
import { formatPrice } from "@/lib/money";
import { resolveCart } from "./lines";

const products = await productRepository.listSummaries();

it("adds up current prices and leaves out items that cannot be bought", () => {
  const { lines, totalMinor } = resolveCart(
    [
      { variantId: "gp-0001-6ml", quantity: 2 }, // AED 95
      { variantId: "gp-0006-3ml", quantity: 1 }, // AED 75
      { variantId: "gp-0011-3ml", quantity: 4 }, // out of stock
      { variantId: "removed", quantity: 1 },
    ],
    products,
  );
  expect(totalMinor).toBe(26_500);
  expect(lines.map((line) => Boolean(line.variant))).toEqual([true, true, false, false]);
  expect(lines[2].product?.name).toBe("Green Fig");
});

it("formats prices in dirhams", () => {
  expect(formatPrice(4500).replace(/\s/g, " ")).toBe("AED 45");
  expect(formatPrice(4550).replace(/\s/g, " ")).toBe("AED 45.50");
});
