import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Remark } from "@/components/page-header";
import { site } from "@/config/site";
import { productRepository } from "@/data/repositories";
import {
  BottleViewer,
  findSimilar,
  ProductDetails,
  productStructuredData,
  Promises,
  PurchasePanel,
} from "@/features/product";
import { ProductCard } from "@/features/shop";
import { Link } from "@/i18n/navigation";
import { Entrances } from "@/motion/entrances";

type Props = PageProps<"/[locale]/shop/[slug]">;

export async function generateStaticParams() {
  return (await productRepository.listSummaries()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await productRepository.getBySlug((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
    openGraph: {
      title: product.name,
      description: product.summary,
      images: [product.images[0].src],
    },
    robots: product.isPlaceholder ? { index: false } : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await productRepository.getBySlug((await params).slug);
  if (!product) notFound();

  const t = await getTranslations("Product");
  const similar = findSimilar(product, await productRepository.listSummaries());
  const structuredData = productStructuredData(product, site.url);
  const [image] = product.images;

  return (
    <div className="page-margins pt-4 pb-24 lg:pb-40">
      {structuredData && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      )}
      <Link
        href="/shop"
        className="inline-flex min-h-11 items-center text-small text-muted hover:text-ink"
      >
        {t("back")}
      </Link>

      <article className="wide:grid wide:grid-cols-12 wide:gap-8">
        <div className="wide:col-span-6">
          <BottleViewer colour={product.liquidColor}>
            <Image
              src={image.src}
              alt={image.alt}
              width={1200}
              height={1500}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 64rem) 46vw, 80vw"
              className="opening-picture h-full w-full object-cover"
            />
          </BottleViewer>
        </div>
        <div className="wide:col-span-5 wide:col-start-8 wide:pt-16 flat:pt-0">
          <h1 className="opening text-display flat:text-title-1">{product.name}</h1>
          <p className="opening mt-4 text-title-3 text-muted [--order:1]">{product.summary}</p>
          {product.isPlaceholder && <Remark className="mt-5">{t("sample")}</Remark>}
          <PurchasePanel variants={product.variants}>
            <ProductDetails product={product} />
          </PurchasePanel>
        </div>
      </article>

      <div className="mt-12 lg:mt-24">
        <Promises />
      </div>

      <section className="mt-24 lg:mt-32">
        <h2 data-enter="title" className="mb-10 text-title-1 lg:mb-14">
          {t("similar")}
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-6">
          {similar.map((other) => (
            <li key={other.id} data-enter="fade" className="max-lg:last:hidden">
              <ProductCard product={other} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </section>
      <Entrances />
    </div>
  );
}
