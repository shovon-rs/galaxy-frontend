import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";
import { contentPages, draftPages } from "@/config/site";
import { ContentPage } from "@/features/content";

type Props = PageProps<"/[locale]/[page]">;

const findPage = (page: string) => contentPages.find((name) => name === page);

export function generateStaticParams() {
  return contentPages.map((page) => ({ page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const name = findPage((await params).page);
  if (!name) return {};
  const { title, intro } = (await getMessages()).Content[name];
  return {
    title,
    description: intro,
    robots: draftPages.includes(name) ? { index: false } : undefined,
  };
}

export default async function TextPage({ params }: Props) {
  const name = findPage((await params).page);
  if (!name) notFound();
  return <ContentPage name={name} questions={name === "faq"} />;
}
