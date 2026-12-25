import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactPage } from "@/features/contact";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Contact");
  return { title: t("title.wholesale"), description: t("intro.wholesale") };
}

export default function Page() {
  return <ContactPage kind="wholesale" />;
}
