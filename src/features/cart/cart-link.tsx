"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { ProductSummary } from "@/data/schemas/product";
import { Link, usePathname } from "@/i18n/navigation";
import { CartView } from "./cart-view";
import { countItems, useCart } from "./store";

/** Opens the cart beside the page. It is a normal link too, so it also works in a new tab. */
export function CartLink({ className }: { className?: string }) {
  const t = useTranslations("Header");
  const cart = useTranslations("Cart");
  const count = useCart((state) => countItems(state.items));
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [products, setProducts] = useState<ProductSummary[]>();

  // Any move to another page closes the drawer.
  useEffect(() => dialog.current?.close(), [pathname]);

  const open = async (event: MouseEvent<HTMLAnchorElement>) => {
    const wantsNewTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (wantsNewTab || pathname === "/cart" || pathname === "/checkout") return;
    event.preventDefault();
    // Safari does not focus what is clicked, so closing would have nowhere to return to.
    event.currentTarget.focus();
    dialog.current?.showModal();
    if (products) return;
    // The product list is only downloaded when a shopper first opens the cart.
    const { productRepository } = await import("@/data/repositories");
    setProducts(await productRepository.listSummaries());
  };

  return (
    <>
      <Link href="/cart" onClick={open} className={className}>
        <span aria-hidden="true">
          {t("cart")}
          {count > 0 && <span className="ms-1.5 tabular-nums">{count}</span>}
        </span>
        <span className="sr-only">{t("cartCount", { count })}</span>
      </Link>
      <dialog
        ref={dialog}
        aria-label={cart("title")}
        data-lenis-prevent
        // A click on the dimmed page lands on the dialog itself.
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        className="ms-auto me-0 my-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-s border-line bg-canvas text-ink transition-transform duration-300 backdrop:bg-canvas/75 sm:w-110 ltr:starting:open:translate-x-full rtl:starting:open:-translate-x-full"
      >
        <div className="min-h-full px-5 pb-10 sm:px-8">
          <div className="flex h-16 items-center justify-between">
            <p className="text-title-2">{cart("title")}</p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="min-h-11 text-muted transition-colors duration-300 hover:text-ink"
            >
              {t("close")}
            </button>
          </div>
          <div className="mt-4">
            {products ? (
              <CartView products={products} compact />
            ) : (
              <div aria-busy="true" className="min-h-80" />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
