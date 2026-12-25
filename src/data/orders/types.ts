import type { OrderRequest } from "../schemas/order";
import type { ProductSummary } from "../schemas/product";

export type Channel = "whatsapp" | "email";

/** A written message, ready for the shopper to send. */
export type Handoff = {
  text: string;
  /** Missing when that contact is not set, or the message is too long for a link. */
  links: Partial<Record<Channel, string>>;
};

export type OrderResult =
  | ({ status: "handoff"; reference: string } & Handoff) // now: WhatsApp or email
  | { status: "payment"; redirectUrl: string } // later: go to the payment provider
  | { status: "error" };

export interface OrderService {
  submit(order: OrderRequest, products: ProductSummary[]): Promise<OrderResult>;
}
