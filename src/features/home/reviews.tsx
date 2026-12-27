import { useTranslations } from "next-intl";
import type { Review } from "@/data/local/reviews";
import { SlidingRow } from "@/components/sliding-row";

/** Real customers' words. Examples are always marked, so nobody takes them for real reviews. */
export function Reviews({ reviews }: { reviews: Review[] }) {
  const t = useTranslations("Home");
  if (!reviews.length) return null;
  return (
    <section className="page-margins py-14 lg:py-24">
      <SlidingRow
        title={t("reviewsTitle")}
        className="auto-cols-[min(84%,24rem)] lg:auto-cols-[calc((100%-3rem)/3)]"
      >
        {reviews.map(({ id, text, name, detail, isPlaceholder }) => (
          <li key={id} data-enter="card">
            <figure className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 lg:p-8">
              <div className="flex items-start justify-between gap-4">
                <svg viewBox="0 0 32 24" aria-hidden="true" className="h-7 text-gold lg:h-8">
                  <path
                    d="M0 24V14C0 6 4 1 12 0v5c-4 1-6 3-6 7h6v12zM18 24V14c0-8 4-13 12-14v5c-4 1-6 3-6 7h6v12z"
                    fill="currentColor"
                  />
                </svg>
                {isPlaceholder && (
                  <p className="rounded-full border border-control px-3 py-1 text-small text-muted">
                    {t("reviewsExample")}
                  </p>
                )}
              </div>
              <blockquote className="mt-6 mb-8 text-title-3">{text}</blockquote>
              <figcaption className="mt-auto border-t border-line pt-5">
                <span className="block font-medium">{name}</span>
                <span className="block text-small text-muted">{detail}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </SlidingRow>
    </section>
  );
}
