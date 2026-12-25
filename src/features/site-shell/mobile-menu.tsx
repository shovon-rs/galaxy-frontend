"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { LogoMark, Wordmark } from "@/components/logo";
import { menuNavigation } from "@/config/navigation";
import { Link } from "@/i18n/navigation";

/** Uses the browser's own dialog, which handles focus, Escape and the page behind it. */
export function MobileMenu({ className }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const t = useTranslations("Header");
  const pages = useTranslations("Pages");
  const close = () => dialog.current?.close();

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
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-canvas text-ink"
      >
        <div className="page-margins pb-12">
          <div className="flex h-16 items-center justify-between">
            <span className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8" />
              <Wordmark className="h-3 w-auto" />
            </span>
            <button type="button" onClick={close} className="min-h-11">
              {t("close")}
            </button>
          </div>
          <ul className="mt-6">
            {menuNavigation.map(({ href, key }) => (
              <li key={key} className="border-b border-line">
                <Link
                  href={href}
                  onClick={close}
                  className="flex min-h-16 items-center text-title-1"
                >
                  {pages(key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
