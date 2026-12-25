"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { countItems, useCart } from "./store";

export function CartLink({ className }: { className?: string }) {
  const t = useTranslations("Header");
  const count = useCart((state) => countItems(state.items));

  return (
    <Link href="/cart" aria-label={t("cartCount", { count })} className={className}>
      {t("cart")}
      {count > 0 && <span className="ms-1.5 tabular-nums">{count}</span>}
    </Link>
  );
}
