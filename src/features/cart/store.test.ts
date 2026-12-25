import { beforeEach, describe, expect, it, vi } from "vitest";

const stored = new Map<string, string>();
const localStorage = {
  getItem: (key: string) => stored.get(key) ?? null,
  setItem: (key: string, value: string) => void stored.set(key, value),
  removeItem: (key: string) => void stored.delete(key),
};
vi.stubGlobal("window", { localStorage });

const { countItems, MAX_QUANTITY, useCart } = await import("./store");
const cart = () => useCart.getState();

describe("cart", () => {
  beforeEach(() => cart().clear());

  it("adds to the same line when a size is added twice", () => {
    cart().add("gp-0001-6ml");
    cart().add("gp-0001-6ml", 2);
    expect(cart().items).toEqual([{ variantId: "gp-0001-6ml", quantity: 3 }]);
  });

  it("keeps quantities within the limits", () => {
    cart().add("a", 999);
    cart().add("b");
    cart().setQuantity("b", 0);
    expect(cart().items.map((item) => item.quantity)).toEqual([MAX_QUANTITY, 1]);
  });

  it("removes one line and counts the rest", () => {
    cart().add("a", 2);
    cart().add("b", 3);
    cart().remove("a");
    expect(countItems(cart().items)).toBe(3);
  });

  it("restores a saved cart", async () => {
    const items = [{ variantId: "a", quantity: 2 }];
    stored.set("galaxy-cart", JSON.stringify({ state: { items }, version: 1 }));
    await useCart.persist.rehydrate();
    expect(cart().items).toEqual(items);
  });

  it("ignores a damaged saved cart", async () => {
    const items = [{ variantId: "a", quantity: -5 }];
    stored.set("galaxy-cart", JSON.stringify({ state: { items }, version: 1 }));
    await useCart.persist.rehydrate();
    expect(cart().items).toEqual([]);
  });
});
