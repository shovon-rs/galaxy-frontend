const CURRENCY = "AED";

/** Formats whole fils as dirhams: 4500 becomes "AED 45", 4550 becomes "AED 45.50". */
export function formatPrice(minor: number, locale = "en"): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-AE" : "en-AE", {
    style: "currency",
    currency: CURRENCY,
    currencyDisplay: "code",
    minimumFractionDigits: minor % 100 === 0 ? 0 : 2,
  }).format(minor / 100);
}
