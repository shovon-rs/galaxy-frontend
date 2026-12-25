import { useMessages, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import { draftPages, type ContentPage as ContentName, type LegalPage } from "@/config/site";

type ContentPageProps = {
  name: ContentName | LegalPage;
  /** Shows each section as a question that opens. */
  questions?: boolean;
};

export function ContentPage({ name, questions }: ContentPageProps) {
  const t = useTranslations("ContentPage");
  const { title, intro, sections } = useMessages().Content[name];

  return (
    <div className="page-margins pt-10 pb-24 lg:pt-20 lg:pb-40">
      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        <header className="lg:col-span-5">
          <h1 className="text-title-1">{title}</h1>
          <p className="mt-5 max-w-[36ch] text-title-3 text-muted">{intro}</p>
          {draftPages.includes(name) && (
            <p className="mt-6 border-s-2 border-amber ps-4 text-small">{t("draft")}</p>
          )}
        </header>
        <div className="mt-12 border-b border-line lg:col-span-6 lg:col-start-7 lg:mt-0">
          {sections.map((section) =>
            questions ? (
              <details key={section.title} className="group border-t border-line">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-title-3 font-medium [&::-webkit-details-marker]:hidden">
                  {section.title}
                  <span aria-hidden="true" className="text-muted group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-[60ch] pb-6 text-muted">{section.text}</p>
              </details>
            ) : (
              <section key={section.title} className="border-t border-line py-7">
                <h2 className="text-title-3">{section.title}</h2>
                <p className="mt-2 max-w-[60ch] text-muted">{section.text}</p>
              </section>
            ),
          )}
        </div>
      </div>
      <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3">
        <ButtonLink href="/shop">{t("shop")}</ButtonLink>
        <ButtonLink href="/contact" variant="text">
          {t("contact")}
        </ButtonLink>
      </div>
    </div>
  );
}
