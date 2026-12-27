import type { ReactNode } from "react";

/** The title of a shop section, with a link or buttons at its end. */
export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 lg:mb-12">
      <h2 data-enter="title" className="text-title-1">
        {title}
      </h2>
      {children}
    </div>
  );
}
