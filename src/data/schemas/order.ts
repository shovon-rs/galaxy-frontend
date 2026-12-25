import { z } from "@/lib/zod";

const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === "" ? undefined : value), schema.optional());

const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d\s()-]{7,20}$/);

export const orderSchema = z.object({
  items: z
    .array(z.object({ variantId: z.string(), quantity: z.number().int().min(1).max(20) }))
    .min(1),
  customer: z.object({
    name: z.string().trim().min(2).max(100),
    phone,
    email: optional(z.email()),
  }),
  address: z.object({
    country: z.string().trim().min(2).max(60),
    city: z.string().trim().min(2).max(80),
    line1: z.string().trim().min(4).max(160),
    line2: optional(z.string().trim().max(160)),
    postalCode: optional(z.string().trim().max(20)), // the UAE does not use postal codes
  }),
  note: optional(z.string().trim().max(500)),
});

export type OrderRequest = z.infer<typeof orderSchema>;

export const enquirySchema = z.object({
  kind: z.enum(["contact", "wholesale"]),
  name: z.string().trim().min(2).max(100),
  company: optional(z.string().trim().max(120)),
  country: optional(z.string().trim().max(60)),
  message: z.string().trim().min(5).max(1000),
});

export type Enquiry = z.infer<typeof enquirySchema>;
