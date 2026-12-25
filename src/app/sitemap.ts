import type { MetadataRoute } from "next";
import { contentPages, draftPages, legalPages, site } from "@/config/site";
import { productRepository } from "@/data/repositories";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await productRepository.listSummaries();
  const isApproved = (page: (typeof contentPages)[number] | (typeof legalPages)[number]) =>
    !draftPages.includes(page);
  const paths = [
    "",
    "/shop",
    "/scent-finder",
    "/contact",
    "/wholesale",
    ...contentPages.filter(isApproved).map((page) => `/${page}`),
    ...legalPages.filter(isApproved).map((page) => `/legal/${page}`),
    ...products.filter((p) => !p.isPlaceholder).map((product) => `/shop/${product.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
