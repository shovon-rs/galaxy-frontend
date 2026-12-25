import { useTranslations } from "next-intl";
import { footerNavigation } from "@/config/navigation";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";

export function SiteFooter() {
  const t = useTranslations("Footer");
  const pages = useTranslations("Pages");

  return (
    <footer className="on-dark bg-ink text-canvas">
      <div className="page-margins grid gap-12 py-16 lg:grid-cols-[1fr_2fr] lg:py-24">
        <div>
          <p className="text-title-2 font-medium">{site.name}</p>
          <p className="mt-2 text-amber-light">{t("tagline")}</p>
        </div>
        <nav aria-label={t("navigation")} className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {footerNavigation.map((group) => (
            <div key={group.key}>
              <h2 className="mb-2 text-small text-line">{t(group.key)}</h2>
              <ul>
                {group.links.map(({ href, key }) => (
                  <li key={key}>
                    <Link
                      href={href}
                      className="inline-flex min-h-11 items-center transition-colors duration-150 hover:text-amber-light"
                    >
                      {pages(key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
