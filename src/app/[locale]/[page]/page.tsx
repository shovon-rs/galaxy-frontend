import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/button";
import { upcomingPages, type UpcomingPage } from "@/config/site";

function isUpcoming(page: string): page is UpcomingPage {
  return (upcomingPages as readonly string[]).includes(page);
}

export function generateStaticParams() {
  return upcomingPages.map((page) => ({ page }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[page]">): Promise<Metadata> {
  const { page } = await params;
  if (!isUpcoming(page)) return {};
  const t = await getTranslations("Pages");
  return { title: t(page), robots: { index: false } };
}

export default async function UpcomingPageView({ params }: PageProps<"/[locale]/[page]">) {
  const { page } = await params;
  if (!isUpcoming(page)) notFound();
  const pages = await getTranslations("Pages");
  const t = await getTranslations("Upcoming");

  return (
    <div className="page-margins section-space">
      <h1 className="text-title-1">{pages(page)}</h1>
      <p className="mt-4 mb-8 text-muted">{t("text")}</p>
      <ButtonLink href="/" variant="secondary">
        {t("home")}
      </ButtonLink>
    </div>
  );
}
