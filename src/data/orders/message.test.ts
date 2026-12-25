import { describe, expect, it } from "vitest";
import { productRepository } from "../repositories";
import { orderSchema } from "../schemas/order";
import { createHandoff, createReference, writeOrder } from "./message";

const products = await productRepository.listSummaries();
const valid = {
  items: [{ variantId: "gp-0001-6ml", quantity: 2 }],
  customer: { name: "Test Shopper", phone: "+971 50 000 0000", email: "" },
  address: { country: "UAE", city: "Dubai", line1: "1 Example Street", line2: "", postalCode: "" },
  note: "",
};
const contacts = { whatsapp: "971500000000", email: "orders@example.com" };

describe("order message", () => {
  it("lists codes, sizes, total and address without empty lines for missing details", () => {
    const text = writeOrder(orderSchema.parse(valid), products, "GP-TEST22")!.replace(
      /\u00a0/g,
      " ",
    );
    expect(text).toContain("2 x Smoked Rose, 6 ml (GP-0001): AED 190");
    expect(text).toContain("Total before delivery: AED 190");
    expect(text).toContain("Address: 1 Example Street, Dubai, UAE");
    expect(text).not.toMatch(/Email|Note|undefined/);
  });

  it("refuses an order with an item that is out of stock", () => {
    const order = orderSchema.parse({
      ...valid,
      items: [{ variantId: "gp-0011-3ml", quantity: 1 }],
    });
    expect(writeOrder(order, products, "GP-TEST22")).toBeNull();
  });

  it("checks phone, email and address", () => {
    const wrong = {
      ...valid,
      customer: { name: "A", phone: "call me", email: "nope" },
      address: { ...valid.address, city: "" },
    };
    const paths = orderSchema.safeParse(wrong).error!.issues.map(({ path }) => path.join("."));
    expect(paths).toEqual(["customer.name", "customer.phone", "customer.email", "address.city"]);
  });
});

describe("message links", () => {
  it("writes safe WhatsApp and email links", () => {
    const { links } = createHandoff("Order 1", "Rose & oud\n50% #1", contacts);
    expect(links.whatsapp).toBe("https://wa.me/971500000000?text=Rose%20%26%20oud%0A50%25%20%231");
    expect(links.email).toMatch(/^mailto:orders@example\.com\?subject=Order%201&body=Rose%20%26/);
  });

  it("offers no link without a contact, or when the message is too long", () => {
    expect(createHandoff("a", "b", { whatsapp: "", email: "" }).links).toEqual({});
    expect(createHandoff("a", "b".repeat(3000), contacts).links.whatsapp).toBeUndefined();
  });

  it("makes readable references", () => {
    expect(createReference()).toMatch(/^GP-[A-HJKMNP-Z2-9]{6}$/);
  });
});
