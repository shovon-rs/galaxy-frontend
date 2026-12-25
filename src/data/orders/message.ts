import { contact } from "@/config/contact";
import { formatPrice } from "@/lib/money";
import type { Enquiry, OrderRequest } from "../schemas/order";
import type { ProductSummary } from "../schemas/product";
import type { Handoff } from "./types";

// Longer links are cut off by some phones and email apps.
const LONGEST_LINK = 1900;

/** The reference helps people find a conversation. It does not prove that an order exists. */
export function createReference(): string {
  const letters = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0, O, 1, I or L
  const random = crypto.getRandomValues(new Uint8Array(6));
  return `GP-${Array.from(random, (value) => letters[value % letters.length]).join("")}`;
}

export function createHandoff(subject: string, text: string, to = contact): Handoff {
  const body = encodeURIComponent(text);
  const links = {
    whatsapp: to.whatsapp && `https://wa.me/${to.whatsapp}?text=${body}`,
    email: to.email && `mailto:${to.email}?subject=${encodeURIComponent(subject)}&body=${body}`,
  };
  const usable = (link: string) => (link && link.length <= LONGEST_LINK ? link : undefined);
  return { text, links: { whatsapp: usable(links.whatsapp), email: usable(links.email) } };
}

// Messages are in English, because the shop team reads them.
export function writeOrder(
  order: OrderRequest,
  products: ProductSummary[],
  reference: string,
): string | null {
  let total = 0;
  const lines: string[] = [];
  for (const { variantId, quantity } of order.items) {
    const product = products.find(({ variants }) => variants.some(({ id }) => id === variantId));
    const variant = product?.variants.find(({ id }) => id === variantId);
    if (!product || !variant?.available) return null;
    const price = variant.priceMinor * quantity;
    total += price;
    lines.push(
      `${quantity} x ${product.name}, ${variant.sizeMl} ml (${product.code}): ${formatPrice(price)}`,
    );
  }

  const { customer, address, note } = order;
  return [
    `New order ${reference}`,
    "",
    ...lines,
    `Total before delivery: ${formatPrice(total)}`,
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    customer.email && `Email: ${customer.email}`,
    `Address: ${[address.line1, address.line2, address.city, address.postalCode, address.country]
      .filter(Boolean)
      .join(", ")}`,
    note && `Note: ${note}`,
  ]
    .filter((line) => line !== undefined)
    .join("\n");
}

export function writeEnquiry(enquiry: Enquiry): string {
  return [
    enquiry.kind === "wholesale" ? "Wholesale enquiry" : "Question from the website",
    "",
    `Name: ${enquiry.name}`,
    enquiry.company && `Company: ${enquiry.company}`,
    enquiry.country && `Country: ${enquiry.country}`,
    "",
    enquiry.message,
  ]
    .filter((line) => line !== undefined)
    .join("\n");
}
