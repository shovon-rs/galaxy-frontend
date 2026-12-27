"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { LineIcon, type LineIconName } from "@/components/line-icon";
import { Logo } from "@/components/logo";
import { menuNavigation } from "@/config/navigation";
import { Link, usePathname } from "@/i18n/navigation";

type PageKey = (typeof menuNavigation)[number]["key"];

/** The two main choices are pictures. Every other page is a row with a drawing. */
const pictures: Partial<Record<PageKey, { image: string; hint: "shopHint" | "finderHint" }>> = {
  shop: { image: "/images/products/night-oud.webp", hint: "shopHint" },
  "scent-finder": { image: "/images/products/smoked-rose.webp", hint: "finderHint" },
};

const icons: Partial<Record<PageKey, LineIconName>> = {
  "how-to-use": "drop",
  "delivery-returns": "truck",
  faq: "question",
  contact: "message",
  about: "globe",
  wholesale: "shop",
};

const categories = [
  { name: "women", href: "/shop?for=women" },
  { name: "men", href: "/shop?for=men" },
  { name: "oud", href: "/shop?family=oud" },
] as const;

/** Uses the browser's own dialog, which handles focus, Escape and the page behind it. */
export function MobileMenu({ className }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const t = useTranslations("Header");
  const pages = useTranslations("Pages");
  const home = useTranslations("Home");
  const pathname = usePathname();
  const close = () => dialog.current?.close();
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={className}
        onClick={(event) => {
          // Safari does not focus what is clicked, so closing would have nowhere to return to.
          event.currentTarget.focus();
          dialog.current?.showModal();
        }}
      >
        {t("menu")}
      </button>
      <dialog
        ref={dialog}
        aria-label={t("menu")}
        data-lenis-prevent
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-canvas text-ink transition-[opacity,translate] duration-300 ease-oil starting:open:-translate-y-3 starting:open:opacity-0"
      >
        <div className="page-margins pb-[calc(2rem+env(safe-area-inset-bottom))]">
          <div className="sticky top-0 z-10 -mx-5 flex h-16 items-center justify-between bg-canvas/90 px-5 backdrop-blur-xl">
            <Logo look="short" className="h-8 w-auto max-[22rem]:h-6" />
            <button
              type="button"
              onClick={close}
              aria-label={t("close")}
              className="grid size-11 place-items-center rounded-full border border-line bg-surface text-gold transition-colors duration-300 hover:border-gold"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
                <path d="M2.5 2.5l11 11M13.5 2.5l-11 11" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>

          <ul className="mt-2 grid grid-cols-2 gap-3">
            {menuNavigation.map(({ href, key }) => {
              const picture = pictures[key];
              if (!picture) return null;
              return (
                <li key={key}>
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={current(href)}
                    className="relative isolate flex h-60 flex-col justify-end overflow-hidden rounded-3xl border border-line p-3.5 transition-colors duration-300 hover:border-gold/60 aria-[current=page]:border-gold short:h-44"
                  >
                    <Image
                      src={picture.image}
                      alt=""
                      fill
                      sizes="50vw"
                      className="-z-20 object-cover object-[50%_0%]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-linear-to-t from-canvas from-22% via-canvas/75 via-40% to-transparent to-70%"
                    />
                    <span className="text-title-3 font-medium max-[22.4rem]:text-body">
                      {pages(key)}
                    </span>
                    <span className="text-small text-ink/80">{t(picture.hint)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <ul className="mt-3 grid grid-cols-3 gap-2" aria-label={home("categoriesTitle")}>
            {categories.map(({ name, href }) => (
              <li key={name}>
                <Link
                  href={href}
                  onClick={close}
                  className="flex min-h-11 items-center justify-center rounded-full border border-control px-2 text-small font-medium whitespace-nowrap transition-colors duration-300 hover:border-gold hover:text-gold-bright"
                >
                  {home(`categories.${name}`)}
                </Link>
              </li>
            ))}
          </ul>

          <ul
            aria-label={t("more")}
            className="mt-5 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface"
          >
            {menuNavigation.map(({ href, key }) => {
              const icon = icons[key];
              if (!icon) return null;
              return (
                <li key={key}>
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={current(href)}
                    className="flex min-h-14 items-center gap-4 px-5 font-medium transition-colors duration-300 hover:text-gold-bright focus-visible:-outline-offset-2 aria-[current=page]:text-gold"
                  >
                    <LineIcon name={icon} className="size-6 shrink-0 text-gold" />
                    <span className="flex-1">{pages(key)}</span>
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-muted rtl:-scale-x-100"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M6 3l5 5-5 5" strokeWidth="1.5" />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </dialog>
    </>
  );
}
