import Image, { type StaticImageData } from "next/image";
import { useMessages, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import { PageHeader, Remark } from "@/components/page-header";
import { draftPages, type ContentPage as ContentName, type LegalPage } from "@/config/site";
import bottleImage from "../../../public/images/bottle-still.webp";
import notesImage from "../../../public/images/notes-still.webp";
import sizesImage from "../../../public/images/sizes-still.webp";

type Section = { title: string; text: string };
type Look = {
  layout: "story" | "steps" | "questions" | "plain";
  picture?: "ripples" | "drop";
  video?: boolean;
};

const looks: Partial<Record<ContentName | LegalPage, Look>> = {
  about: { layout: "story", picture: "ripples" },
  "how-to-use": { layout: "steps", picture: "drop", video: true },
  faq: { layout: "questions", picture: "ripples" },
};

const storyImages: StaticImageData[] = [bottleImage, notesImage, sizesImage];

/** Large pictures beside the text, changing sides. Sections without a picture come last. */
function Story({ sections }: { sections: Section[] }) {
  return (
    <div className="space-y-20 lg:space-y-32">
      {sections.map((section, i) => {
        const image = storyImages[i];
        if (!image)
          return (
            <section key={section.title} className="reveal border-t border-line pt-10 lg:pt-14">
              <h2 className="text-title-1">{section.title}</h2>
              <p className="mt-4 max-w-[52ch] text-title-3 text-muted">{section.text}</p>
            </section>
          );
        return (
          <section
            key={section.title}
            className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 md:grid-cols-2 lg:gap-16"
          >
            <div
              data-bleed
              className={`flex justify-center overflow-clip ${i % 2 ? "md:order-2" : ""}`}
            >
              <Image
                src={image}
                alt=""
                sizes="(min-width: 48rem) 46vw, 92vw"
                className="reveal-zoom h-[min(62svh,34rem)] w-auto max-w-full mask-x-from-85% mask-x-to-100% mask-y-from-86% mask-y-to-100% object-contain"
              />
            </div>
            {/* The first one is on screen at once, so it must not wait for scrolling to appear. */}
            <div className={i > 0 ? "reveal" : undefined}>
              <h2 className="text-title-1">{section.title}</h2>
              <p className="mt-5 max-w-[44ch] text-title-3 text-muted">{section.text}</p>
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Steps({ sections }: { sections: Section[] }) {
  return (
    <ol>
      {sections.map((section, i) => (
        <li
          key={section.title}
          className="grid gap-x-8 gap-y-3 border-t border-line py-10 md:grid-cols-12 lg:py-14"
        >
          <span aria-hidden="true" className="text-display text-gold md:col-span-3">
            {i + 1}
          </span>
          <h2 className="text-title-1 md:col-span-9 lg:col-span-4">{section.title}</h2>
          <p className="max-w-[48ch] text-title-3 text-muted md:col-span-9 md:col-start-4 lg:col-span-5 lg:col-start-8">
            {section.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

function Questions({ sections }: { sections: Section[] }) {
  return (
    <div className="border-b border-line lg:ms-[25%]">
      {sections.map((section) => (
        <details key={section.title} name="questions" className="group border-t border-line">
          <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-6 py-5 text-title-2 font-light transition-colors duration-300 hover:text-gold-bright [&::-webkit-details-marker]:hidden">
            {section.title}
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="size-5 shrink-0 text-gold transition-transform duration-600 ease-oil group-open:rotate-45"
            >
              <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </summary>
          <p className="max-w-[56ch] pb-8 text-title-3 text-muted">{section.text}</p>
        </details>
      ))}
    </div>
  );
}

function Plain({ sections }: { sections: Section[] }) {
  return (
    <div className="border-b border-line">
      {sections.map((section) => (
        <section
          key={section.title}
          className="grid gap-x-8 gap-y-3 border-t border-line py-8 lg:grid-cols-12 lg:py-12"
        >
          <h2 className="text-title-2 lg:col-span-5">{section.title}</h2>
          <p className="max-w-[60ch] text-muted lg:col-span-7 lg:text-title-3">{section.text}</p>
        </section>
      ))}
    </div>
  );
}

const layouts = { story: Story, steps: Steps, questions: Questions, plain: Plain };

export function ContentPage({ name }: { name: ContentName | LegalPage }) {
  const t = useTranslations("ContentPage");
  const { title, intro, sections } = useMessages().Content[name];
  const { layout, ...header }: Look = looks[name] ?? { layout: "plain" };
  const Layout = layouts[layout];

  return (
    <>
      <PageHeader title={title} intro={intro} {...header}>
        {draftPages.includes(name) && <Remark className="mt-6">{t("draft")}</Remark>}
      </PageHeader>
      <div className="page-margins pt-8 pb-24 lg:pt-16 lg:pb-40">
        <Layout sections={sections} />
        <div className="mt-16 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-24">
          <ButtonLink href="/shop">{t("shop")}</ButtonLink>
          <ButtonLink href="/contact" variant="text">
            {t("contact")}
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
