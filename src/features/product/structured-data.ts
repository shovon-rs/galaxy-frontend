import type { Product } from "@/data/schemas/product";

/** Product facts for search engines. Sample products are never described as real ones. */
export function productStructuredData(product: Product, siteUrl: string): string | null {
  if (product.isPlaceholder) return null;
  const url = `${siteUrl}/shop/${product.slug}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    sku: product.code,
    image: product.images.map((image) => `${siteUrl}${image.src}`),
    offers: product.variants.map((variant) => ({
      "@type": "Offer",
      url,
      sku: variant.id,
      name: `${variant.sizeMl} ml`,
      price: (variant.priceMinor / 100).toFixed(2),
      priceCurrency: "AED",
      availability: `https://schema.org/${variant.available ? "InStock" : "OutOfStock"}`,
    })),
  };
  // Stops text in the data from closing the script tag.
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}
