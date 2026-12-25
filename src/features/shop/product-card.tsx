import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { ProductSummary } from "@/data/schemas/product";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/money";
import { isAvailable, lowestPrice } from "./filter";

type ProductCardProps = {
  product: ProductSummary;
  /** Loads the picture at once. Use it only for cards on the first screen. */
  priority?: boolean;
  headingLevel?: "h2" | "h3";
};

export function ProductCard({ product, priority, headingLevel: Heading = "h2" }: ProductCardProps) {
  const t = useTranslations("Product");
  const locale = useLocale();
  const { notes } = product;
  const available = isAvailable(product);

  return (
    <article className="group relative">
      <Image
        src={product.images[0].src}
        alt=""
        width={1200}
        height={1500}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        sizes="(min-width: 64rem) 30vw, 46vw"
        className={cn(
          "h-auto w-full mask-x-from-88% mask-x-to-100% transition-transform duration-600 ease-oil group-hover:scale-[1.03]",
          !available && "opacity-55",
        )}
      />
      <Heading className="mt-2 text-title-3 font-medium">
        {/* The link covers the whole card but reads as the oil's name only. */}
        <Link href={`/shop/${product.slug}`} className="after:absolute after:inset-0">
          {product.name}
        </Link>
      </Heading>
      <p className="mt-1 text-small text-muted">
        {[notes.top[0], notes.heart[0], notes.base[0]].join(", ")}
      </p>
      <p className="mt-2 tabular-nums">
        {available
          ? t("from", { price: formatPrice(lowestPrice(product), locale) })
          : t("outOfStock")}
      </p>
    </article>
  );
}
