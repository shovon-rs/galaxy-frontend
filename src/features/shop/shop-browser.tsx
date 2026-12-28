"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/button";
import { OptionGroup } from "@/components/option-group";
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
import { cn } from "@/lib/cn";
import { ProductGrid } from "./product-grid";
import { Entrances } from "@/motion/entrances";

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
  const menusInUse = [filters.audience, filters.mood].filter(Boolean).length;
  const [open, setOpen] = useState(menusInUse > 0);
  const families = useRef<HTMLDivElement>(null);
  const results = useRef<HTMLDivElement>(null);

  const change = (next: Partial<ShopFilters>) => {
    const query = writeFilters({ ...filters, ...next });
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  };
  /** Someone far down the list would otherwise land in the middle of the new results. */
  const showStart = () => {
    const start = results.current;
    if (start && start.getBoundingClientRect().top < 0) start.scrollIntoView();
  };
  const clear = () => {
    window.history.replaceState(null, "", window.location.pathname);
    showStart();
  };

  // The chosen family may be outside the visible part of the row on a phone.
  useEffect(() => {
    const pill = families.current?.querySelector("input:checked")?.closest("label");
    const row = pill?.parentElement;
    if (pill && row)
      row.scrollTo({ left: pill.offsetLeft + (pill.offsetWidth - row.clientWidth) / 2 });
  }, [filters.family]);

  const all = { value: "", label: t("all") };
  const filtered = Boolean(filters.search || filters.family || filters.audience || filters.mood);

  return (
    <>
      <search className="contents">
        <div className="page-margins grid grid-cols-[minmax(0,1fr)_auto] gap-3 pt-2 pb-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          <TextField
            type="search"
            label={t("search")}
            value={filters.search}
            onChange={(event) => change({ search: event.target.value })}
            autoComplete="off"
            enterKeyHint="search"
            className="md:col-span-3"
          />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="shop-menus"
            onClick={() => setOpen(!open)}
            className="flex min-h-16 items-center gap-2.5 rounded-2xl border border-control bg-surface px-3.5 min-[24rem]:px-5 transition-colors duration-300 aria-expanded:border-gold md:hidden"
          >
            <svg
              viewBox="0 0 18 14"
              aria-hidden="true"
              className="h-3.5 w-4.5 text-gold max-[22.4rem]:hidden"
            >
              <path d="M0 2h18M3 7h12M6 12h6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            {t("filters")}
            {menusInUse > 0 && <span className="text-gold tabular-nums">{menusInUse}</span>}
          </button>
          {/* Three menus: behind the button on phones, always in view on larger screens. */}
          <div
            id="shop-menus"
            className={cn(
              "col-span-full grid grid-cols-2 gap-3 md:contents",
              !open && "max-md:hidden",
            )}
          >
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
              onChange={(event) =>
                change({ mood: moods.find((mood) => mood === event.target.value) })
              }
              options={[all, ...moods.map((value) => ({ value, label: words(`mood.${value}`) }))]}
            />
            <SelectField
              label={t("sort")}
              value={filters.sort}
              onChange={(event) =>
                change({ sort: sortOrders.find((order) => order === event.target.value) })
              }
              options={sortOrders.map((value) => ({ value, label: t(sortLabels[value]) }))}
              className="max-md:col-span-2"
            />
          </div>
        </div>
        {/* Stays below the menu while the oils scroll past. */}
        <div
          ref={families}
          className="sticky top-16 z-30 border-b border-line bg-canvas/90 backdrop-blur-xl flat:static"
        >
          <div className="page-margins">
            <OptionGroup
              look="pills"
              legend={t("family")}
              name="family"
              value={filters.family ?? ""}
              onChange={(value) => {
                change({ family: scentFamilies.find((family) => family === value) });
                showStart();
              }}
              options={[
                all,
                ...scentFamilies.map((value) => ({ value, label: words(`family.${value}`) })),
              ]}
            />
          </div>
        </div>
      </search>

      <div ref={results} className="page-margins scroll-mt-32 pb-24 lg:pb-32">
        <div className="flex min-h-16 items-center justify-between gap-4">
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
      </div>
      <Entrances />
    </>
  );
}
