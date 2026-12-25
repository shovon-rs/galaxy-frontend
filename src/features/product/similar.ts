import type { ProductSummary } from "@/data/schemas/product";

type Comparable = Pick<ProductSummary, "id" | "family" | "moods" | "notes" | "strength">;

const allNotes = ({ notes }: Comparable) => [...notes.top, ...notes.heart, ...notes.base];

/** The closest oils: same family first, then shared notes, moods and strength. */
export function findSimilar(
  product: Comparable,
  products: ProductSummary[],
  count = 3,
): ProductSummary[] {
  const score = (other: ProductSummary) =>
    (other.family === product.family ? 4 : 0) +
    2 * allNotes(other).filter((note) => allNotes(product).includes(note)).length +
    other.moods.filter((mood) => product.moods.includes(mood)).length +
    (other.strength === product.strength ? 1 : 0);

  return products
    .filter((other) => other.id !== product.id && other.variants.some((v) => v.available))
    .toSorted((a, b) => score(b) - score(a))
    .slice(0, count);
}
