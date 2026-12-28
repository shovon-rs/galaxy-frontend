import type { ReactNode } from "react";

/** The last thing on a page: one clear suggestion, with its buttons. */
export function EndBand({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-line bg-surface">
      <div className="page-margins flex flex-wrap items-center justify-between gap-x-12 gap-y-7 py-16 lg:py-24">
        <div>
          <h2 data-enter="title" className="text-title-1">
            {title}
          </h2>
          <p data-enter="rise" className="mt-3 max-w-[52ch] text-pretty text-muted">
            {text}
          </p>
        </div>
        <div data-enter="fade" className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {children}
        </div>
      </div>
    </section>
  );
}
