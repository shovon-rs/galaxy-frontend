import { createHandoff, createReference, writeOrder } from "./message";
import type { OrderService } from "./types";

/** Writes the order as a message for WhatsApp or email. Nothing is sent or stored by the site. */
const handoffOrderService: OrderService = {
  async submit(order, products) {
    const reference = createReference();
    const text = writeOrder(order, products, reference);
    if (!text) return { status: "error" };
    return { status: "handoff", reference, ...createHandoff(`Order ${reference}`, text) };
  },
};

// The one place to switch to an API with online payment.
export const orderService: OrderService = handoffOrderService;
export { createHandoff, writeEnquiry } from "./message";
export type { Handoff } from "./types";
