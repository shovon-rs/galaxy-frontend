import { SlidingRow } from "@/components/sliding-row";
import type { ProductSummary } from "@/data/schemas/product";
import { ProductCard } from "./product-card";

/** Four or so oils under a title. On small screens they slide sideways. */
export function ProductRow({ title, products }: { title: string; products: ProductSummary[] }) {
  if (!products.length) return null;
  return (
    <SlidingRow
      title={title}
      className="auto-cols-[min(72%,17rem)] lg:auto-cols-[calc((100%-4.5rem)/4)]"
    >
      {products.map((product) => (
        <li key={product.id} data-enter="fade">
          <ProductCard product={product} headingLevel="h3" />
        </li>
      ))}
    </SlidingRow>
  );
}
