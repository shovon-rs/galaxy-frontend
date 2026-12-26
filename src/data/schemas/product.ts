import { z } from "@/lib/zod";

export const scentFamilies = [
  "floral",
  "woody",
  "amber",
  "fresh",
  "citrus",
  "gourmand",
  "oud",
  "musk",
] as const;
export const audiences = ["women", "men", "unisex"] as const;
export const moods = ["daily", "evening", "office", "special", "summer", "winter"] as const;
export const strengths = ["light", "moderate", "strong"] as const;

export const variantSchema = z.object({
  id: z.string().min(1), // e.g. "gp-0001-6ml"
  sizeMl: z.number().positive(),
  priceMinor: z.number().int().positive(), // 4500 means AED 45.00
  available: z.boolean(), // edited by hand until the backend exists
});

const noteList = z.array(z.string().min(1)).min(1);

export const productSchema = z.object({
  id: z.string().min(1),
  code: z.string().min(1), // shown in every order
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: z.string().min(1),
  family: z.enum(scentFamilies),
  audience: z.enum(audiences),
  moods: z.array(z.enum(moods)).min(1),
  summary: z.string().min(1), // one plain sentence
  description: z.string().min(1),
  strength: z.enum(strengths), // judged by the client, not a promise
  notes: z.object({ top: noteList, heart: noteList, base: noteList }),
  liquidColor: z.string().regex(/^#[0-9a-f]{6}$/i), // drives the 3D liquid
  variants: z.array(variantSchema).min(1),
  ingredients: z.string().optional(), // required for every product at launch
  images: z.array(z.object({ src: z.string().startsWith("/"), alt: z.string().min(1) })).min(1),
  featured: z.boolean(),
  arrival: z.enum(["new", "back"]).optional(), // new in the shop, or back in stock
  isPlaceholder: z.boolean(), // must be false for every product at launch
});

/** The whole list, checked for repeated names in addresses, codes and sizes. */
export const productListSchema = z.array(productSchema).superRefine((products, context) => {
  const seen = new Set<string>();
  for (const product of products) {
    const keys = [product.id, product.code, product.slug, ...product.variants.map((v) => v.id)];
    for (const key of new Set(keys)) {
      if (seen.has(key)) context.addIssue({ code: "custom", message: `"${key}" is used twice` });
      seen.add(key);
    }
  }
});

export type Product = z.infer<typeof productSchema>;
export type ProductVariant = z.infer<typeof variantSchema>;
export type ScentFamily = Product["family"];

/** The light version used by the shop list, search and cart. */
export type ProductSummary = Pick<
  Product,
  | "id"
  | "code"
  | "slug"
  | "name"
  | "family"
  | "audience"
  | "moods"
  | "notes"
  | "strength"
  | "variants"
  | "images"
  | "featured"
  | "arrival"
  | "isPlaceholder"
>;
