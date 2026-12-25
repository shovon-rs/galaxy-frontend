import { z } from "@/lib/zod";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const MAX_QUANTITY = 20;

// Only IDs and quantities are stored. Names and prices always come from product data.
const cartItemsSchema = z.array(
  z.object({
    variantId: z.string().min(1),
    quantity: z.number().int().min(1).max(MAX_QUANTITY),
  }),
);

export type CartItem = z.infer<typeof cartItemsSchema>[number];

type CartState = {
  items: CartItem[];
  add: (variantId: string, quantity?: number) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  remove: (variantId: string) => void;
  clear: () => void;
};

const limit = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(quantity)));

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (variantId, quantity = 1) =>
        set(({ items }) => {
          const existing = items.find((item) => item.variantId === variantId);
          if (!existing) return { items: [...items, { variantId, quantity: limit(quantity) }] };
          return {
            items: items.map((item) =>
              item === existing ? { ...item, quantity: limit(item.quantity + quantity) } : item,
            ),
          };
        }),
      setQuantity: (variantId, quantity) =>
        set(({ items }) => ({
          items: items.map((item) =>
            item.variantId === variantId ? { ...item, quantity: limit(quantity) } : item,
          ),
        })),
      remove: (variantId) =>
        set(({ items }) => ({ items: items.filter((item) => item.variantId !== variantId) })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "galaxy-cart",
      version: 1,
      partialize: ({ items }) => ({ items }),
      // A damaged or hand-edited cart is ignored instead of breaking the page.
      merge: (stored, current) => {
        const parsed = cartItemsSchema.safeParse((stored as { items?: unknown } | null)?.items);
        return { ...current, items: parsed.success ? parsed.data : [] };
      },
    },
  ),
);

export function countItems(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}
