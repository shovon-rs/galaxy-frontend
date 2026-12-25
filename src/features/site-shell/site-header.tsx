import { useTranslations } from "next-intl";
import { LogoMark, Wordmark } from "@/components/logo";
import { mainNavigation } from "@/config/navigation";
import { CartLink } from "@/features/cart";
import { Link } from "@/i18n/navigation";
import { HeaderLinks } from "./header-links";
import { MobileMenu } from "./mobile-menu";

const linkStyle =
  "inline-flex min-h-11 items-center hover:text-gold transition-colors duration-150";

export function SiteHeader() {
  const t = useTranslations("Header");
  const pages = useTranslations("Pages");

  return (
    <header className="sticky top-0 z-40">
      <div aria-hidden="true" className="header-backdrop absolute inset-0 -z-10" />
      <div className="page-margins flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={t("home")}
          className="inline-flex min-h-11 shrink-0 items-center gap-2.5"
        >
          <LogoMark className="h-8 w-8 max-[22rem]:hidden" />
          <Wordmark className="h-3 w-auto md:h-3.5" />
        </Link>

        <HeaderLinks>
          <nav aria-label={t("mainNavigation")} className="flex items-center gap-6 lg:gap-10">
            {mainNavigation.map(({ href, key }) => (
              <Link
                key={key}
                href={href}
                className={key === "shop" ? linkStyle : `${linkStyle} max-md:hidden`}
              >
                {pages(key)}
              </Link>
            ))}
            <CartLink className={linkStyle} />
            <MobileMenu className={`${linkStyle} md:hidden`} />
          </nav>
        </HeaderLinks>
      </div>
    </header>
  );
}
