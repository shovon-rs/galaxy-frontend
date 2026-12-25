import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { SiteFooter, SiteHeader } from "@/features/site-shell";
import { directionOf, routing } from "@/i18n/routing";
import "../globals.css";

const latin = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-latin",
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500"],
  variable: "--font-arabic",
  adjustFontFallback: false,
  preload: false, // only fetched when Arabic text is on the page
});

// Every page is finished before it is sent, so unknown addresses get a real 404 status.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return {
    metadataBase: new URL(site.url),
    title: { default: t("title"), template: `%s | ${site.name}` },
    description: t("description"),
    openGraph: { siteName: site.name, type: "website" },
    robots: site.isLive ? undefined : { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: "#0b0806" };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations("Header");
  // The long page texts are only needed on the server, so they are not sent to the browser.
  const messages = { ...(await getMessages()), Content: undefined };

  return (
    <html
      lang={locale}
      dir={directionOf(locale)}
      className={`${latin.variable} ${arabic.variable} font-sans`}
    >
      <body className="flex min-h-svh flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-4 focus:py-3"
        >
          {t("skip")}
        </a>
        <NextIntlClientProvider messages={messages}>
          <SiteHeader />
          <main id="content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
