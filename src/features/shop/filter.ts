import Fuse from "fuse.js";
import {
  audiences,
  moods,
  scentFamilies,
  type ProductSummary,
  type ProductVariant,
} from "@/data/schemas/product";

export const sortOrders = ["featured", "price-up", "price-down", "name"] as const;
export type SortOrder = (typeof sortOrders)[number];

export type ShopFilters = {
  search: string;
  family?: (typeof scentFamilies)[number];
  audience?: (typeof audiences)[number];
  mood?: (typeof moods)[number];
  sort: SortOrder;
};

function known<T extends string>(values: readonly T[], value: string | null): T | undefined {
  return values.find((candidate) => candidate === value);
}

/** Reads filters from the page address. Unknown values are ignored. */
export function readFilters(params: URLSearchParams): ShopFilters {
  return {
    search: params.get("q") ?? "",
    family: known(scentFamilies, params.get("family")),
    audience: known(audiences, params.get("for")),
    mood: known(moods, params.get("mood")),
    sort: known(sortOrders, params.get("sort")) ?? "featured",
  };
}

export function writeFilters(filters: ShopFilters): string {
  const params = new URLSearchParams();
  if (filters.search) params.set("q", filters.search);
  if (filters.family) params.set("family", filters.family);
  if (filters.audience) params.set("for", filters.audience);
  if (filters.mood) params.set("mood", filters.mood);
  if (filters.sort !== "featured") params.set("sort", filters.sort);
  return params.toString();
}

export function isAvailable(product: ProductSummary): boolean {
  return product.variants.some((variant) => variant.available);
}

/** The cheapest size a shopper can really buy, or the cheapest listed one if none is in stock. */
export function startingVariant({ variants }: Pick<ProductSummary, "variants">): ProductVariant {
  const inStock = variants.filter((variant) => variant.available);
  return (inStock.length ? inStock : variants).reduce((cheapest, variant) =>
    variant.priceMinor < cheapest.priceMinor ? variant : cheapest,
  );
}

export function lowestPrice(product: Pick<ProductSummary, "variants">): number {
  return startingVariant(product).priceMinor;
}

const compare: Record<SortOrder, (a: ProductSummary, b: ProductSummary) => number> = {
  featured: (a, b) => Number(b.featured) - Number(a.featured),
  "price-up": (a, b) => lowestPrice(a) - lowestPrice(b),
  "price-down": (a, b) => lowestPrice(b) - lowestPrice(a),
  name: (a, b) => a.name.localeCompare(b.name),
};

/** Forgives small typing mistakes, such as "jasmin" or "vanila". */
export function createSearch(products: ProductSummary[]) {
  const index = new Fuse(products, {
    threshold: 0.3,
    ignoreLocation: true,
    minMatchCharLength: 2,
    keys: [
      { name: "name", weight: 3 },
      { name: "code", weight: 2 },
      { name: "family", weight: 2 },
      "notes.top",
      "notes.heart",
      "notes.base",
    ],
  });
  return (text: string) => {
    const trimmed = text.trim();
    return trimmed.length < 2 ? products : index.search(trimmed).map(({ item }) => item);
  };
}

export function applyFilters(
  search: (text: string) => ProductSummary[],
  filters: ShopFilters,
): ProductSummary[] {
  const { family, audience, mood, sort } = filters;
  const found = search(filters.search).filter(
    (product) =>
      (!family || product.family === family) &&
      // An oil for everyone also suits a search for women or men.
      (!audience || product.audience === audience || product.audience === "unisex") &&
      (!mood || product.moods.includes(mood)),
  );
  // While searching, the best match stays first unless the shopper chose another order.
  if (filters.search.trim().length >= 2 && sort === "featured") return found;
  // Oils in stock always come before those that are not.
  return found.toSorted(
    (a, b) => Number(isAvailable(b)) - Number(isAvailable(a)) || compare[sort](a, b),
  );
}
