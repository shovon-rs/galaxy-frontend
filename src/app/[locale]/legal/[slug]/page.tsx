import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";
import { draftPages, legalPages } from "@/config/site";
import { ContentPage } from "@/features/content";

type Props = PageProps<"/[locale]/legal/[slug]">;

const findPage = (slug: string) => legalPages.find((name) => name === slug);

export function generateStaticParams() {
  return legalPages.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const name = findPage((await params).slug);
  if (!name) return {};
  const { title, intro } = (await getMessages()).Content[name];
  return {
    title,
    description: intro,
    robots: draftPages.includes(name) ? { index: false } : undefined,
  };
}

export default async function LegalPage({ params }: Props) {
  const name = findPage((await params).slug);
  if (!name) notFound();
  return <ContentPage name={name} />;
}
