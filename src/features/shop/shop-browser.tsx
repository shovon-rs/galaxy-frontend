"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { Button } from "@/components/button";
import { SelectField } from "@/components/select-field";
import { TextField } from "@/components/text-field";
import { audiences, moods, scentFamilies, type ProductSummary } from "@/data/schemas/product";
import {
  applyFilters,
  createSearch,
  readFilters,
  sortOrders,
  writeFilters,
  type ShopFilters,
} from "./filter";
import { ProductGrid } from "./product-grid";

const sortLabels = {
  featured: "sortFeatured",
  "price-up": "sortPriceUp",
  "price-down": "sortPriceDown",
  name: "sortName",
} as const;

/** Filters live in the page address, so a filtered view can be shared or reopened. */
export function ShopBrowser({ products }: { products: ProductSummary[] }) {
  const t = useTranslations("Shop");
  const words = useTranslations("Product");
  const params = useSearchParams();
  const filters = readFilters(new URLSearchParams(params.toString()));
  const search = useMemo(() => createSearch(products), [products]);
  const found = applyFilters(search, filters);

  const change = (next: Partial<ShopFilters>) => {
    const query = writeFilters({ ...filters, ...next });
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  };
  const clear = () => window.history.replaceState(null, "", window.location.pathname);

  const all = { value: "", label: t("all") };
  const filtered = Boolean(filters.search || filters.family || filters.audience || filters.mood);

  return (
    <>
      <search className="mb-10 grid grid-cols-2 gap-x-4 gap-y-5 lg:mb-14 lg:grid-cols-6 lg:items-end lg:gap-x-8">
        <TextField
          type="search"
          label={t("search")}
          value={filters.search}
          onChange={(event) => change({ search: event.target.value })}
          autoComplete="off"
          enterKeyHint="search"
          className="col-span-2"
        />
        <SelectField
          label={t("family")}
          value={filters.family ?? ""}
          onChange={(event) =>
            change({ family: scentFamilies.find((family) => family === event.target.value) })
          }
          options={[
            all,
            ...scentFamilies.map((value) => ({ value, label: words(`family.${value}`) })),
          ]}
        />
        <SelectField
          label={t("audience")}
          value={filters.audience ?? ""}
          onChange={(event) =>
            change({ audience: audiences.find((audience) => audience === event.target.value) })
          }
          options={[
            all,
            ...audiences.map((value) => ({ value, label: words(`audience.${value}`) })),
          ]}
        />
        <SelectField
          label={t("mood")}
          value={filters.mood ?? ""}
          onChange={(event) => change({ mood: moods.find((mood) => mood === event.target.value) })}
          options={[all, ...moods.map((value) => ({ value, label: words(`mood.${value}`) }))]}
        />
        <SelectField
          label={t("sort")}
          value={filters.sort}
          onChange={(event) =>
            change({ sort: sortOrders.find((order) => order === event.target.value) })
          }
          options={sortOrders.map((value) => ({ value, label: t(sortLabels[value]) }))}
        />
      </search>

      <div className="mb-6 flex min-h-12 items-center justify-between gap-4">
        <p role="status" className="text-small text-muted">
          {t("count", { count: found.length })}
        </p>
        {filtered && (
          <Button variant="text" onClick={clear}>
            {t("clear")}
          </Button>
        )}
      </div>

      {found.length > 0 ? (
        <ProductGrid products={found} feature={!filtered} />
      ) : (
        <div className="py-16">
          <h2 className="text-title-2">{t("emptyTitle")}</h2>
          <p className="mt-2 text-muted">{t("emptyText")}</p>
        </div>
      )}
    </>
  );
}
