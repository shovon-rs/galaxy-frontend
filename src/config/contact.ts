// Set these in .env.local or at the hosting service. Nothing is shown until the client confirms them.
export const contact = {
  /** Digits only, with country code, e.g. 9715XXXXXXXX */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  email: (process.env.NEXT_PUBLIC_ORDER_EMAIL ?? "").trim(),
};
