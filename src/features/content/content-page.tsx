import Image, { type StaticImageData } from "next/image";
import { useMessages, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import { EndBand } from "@/components/end-band";
import { LineIcon, type LineIconName } from "@/components/line-icon";
import { PageHeader, Remark, type HeaderPicture } from "@/components/page-header";
import { draftPages, type ContentPage as ContentName, type LegalPage } from "@/config/site";
import { cn } from "@/lib/cn";
import dropperImage from "../../../public/images/oil-dropper.webp";
import amberImage from "../../../public/images/products/desert-amber.webp";
import roseImage from "../../../public/images/products/smoked-rose.webp";
import sandalImage from "../../../public/images/products/sandal-road.webp";

type Topic = "basics" | "choosing" | "ordering" | "care";
type Section = { title: string; text: string; topic?: string };
type Look = { layout: keyof typeof layouts; picture?: HeaderPicture };

const looks: Partial<Record<ContentName | LegalPage, Look>> = {
  about: { layout: "story", picture: "dubai" },
  "how-to-use": { layout: "steps", picture: "drop" },
  faq: { layout: "questions", picture: "vanilla" },
  "delivery-returns": { layout: "cards", picture: "globe" },
};

const storyImages: StaticImageData[] = [roseImage, sandalImage, amberImage];

/** Large pictures beside the text, changing sides. Sections without a picture come last. */
function Story({ sections }: { sections: Section[] }) {
  const t = useTranslations("ContentPage");
  return (
    <div className="space-y-20 lg:space-y-32">
      {sections.map((section, i) => {
        const image = storyImages[i];
        if (!image)
          return (
            <section
              key={section.title}
              data-enter="fade"
              className="rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:p-16"
            >
              <h2 className="text-title-1">{section.title}</h2>
              <p className="mt-4 max-w-[52ch] text-title-3 text-muted">{section.text}</p>
              <ButtonLink href="/wholesale" className="mt-8">
                {t("wholesale")}
              </ButtonLink>
            </section>
          );
        return (
          <section
            key={section.title}
            className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 md:grid-cols-2 lg:gap-16"
          >
            <div
              data-enter="card"
              className={cn("overflow-hidden rounded-3xl", i % 2 === 1 && "md:order-2")}
            >
              <Image
                src={image}
                data-enter="picture"
                alt=""
                sizes="(min-width: 48rem) 46vw, 92vw"
                className="aspect-5/6 w-full object-cover"
              />
            </div>
            <div>
              <h2 data-enter="title" className="text-title-1">
                {section.title}
              </h2>
              <p data-enter="rise" className="mt-5 max-w-[44ch] text-title-3 text-muted">
                {section.text}
              </p>
            </div>
          </section>
        );
      })}
    </div>
  );
}

/** Numbered steps beside a picture that stays in view. */
function Steps({ sections }: { sections: Section[] }) {
  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-8 lg:gap-16">
      <div className="md:col-span-5">
        <Image
          src={dropperImage}
          data-enter="fade"
          alt=""
          sizes="(min-width: 48rem) 40vw, 92vw"
          className="aspect-square w-full rounded-3xl object-cover md:sticky md:top-24 md:aspect-3/4 md:max-h-[calc(100svh-8rem)]"
        />
      </div>
      <ol className="md:col-span-7">
        {sections.map((section, i) => (
          <li
            key={section.title}
            data-enter="rise"
            className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-8 first:border-t-0 md:first:pt-0 lg:grid-cols-[6rem_1fr] lg:py-12"
          >
            <span aria-hidden="true" className="text-title-1 text-gold tabular-nums">
              {i + 1}
            </span>
            <div>
              <h2 className="text-title-1">{section.title}</h2>
              <p className="mt-3 max-w-[48ch] text-muted lg:text-title-3">{section.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const topics: Topic[] = ["basics", "choosing", "ordering", "care"];

/** Questions that open one at a time, in groups. */
function Questions({ sections }: { sections: Section[] }) {
  const t = useTranslations("ContentPage");
  return (
    <div className="space-y-14 lg:space-y-20">
      {topics.map((topic) => (
        <section key={topic} className="grid gap-x-8 gap-y-4 lg:grid-cols-12">
          <h2 data-enter="title" className="text-title-2 text-gold lg:col-span-4 lg:pt-5">
            {t(`topics.${topic}`)}
          </h2>
          <div className="border-b border-line lg:col-span-8">
            {sections
              .filter((section) => section.topic === topic)
              .map((section, i) => (
                <details
                  key={section.title}
                  data-enter="fade"
                  name="questions"
                  // The first answer shows that the others open too.
                  open={topic === topics[0] && i === 0}
                  className="group border-t border-line"
                >
                  <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-6 py-4 text-title-3 transition-colors duration-300 hover:text-gold-bright lg:min-h-20 lg:text-title-2 lg:font-light [&::-webkit-details-marker]:hidden">
                    {section.title}
                    <svg
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                      className="size-5 shrink-0 text-gold transition-transform duration-600 ease-oil group-open:rotate-45"
                    >
                      <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </summary>
                  <p className="max-w-[56ch] pb-7 text-muted lg:text-title-3">{section.text}</p>
                </details>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const cardIcons: LineIconName[] = ["message", "truck", "globe", "back", "box"];

/** Short facts, each with a drawing. The first one is the widest. */
function Cards({ sections }: { sections: Section[] }) {
  return (
    <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
      {sections.map((section, i) => (
        <section
          key={section.title}
          data-enter="card"
          className={cn(
            "rounded-3xl border border-line bg-surface p-6 lg:p-8",
            i < 2 ? "lg:col-span-3" : "lg:col-span-2",
            i === sections.length - 1 && sections.length % 2 === 1 && "md:max-lg:col-span-2",
          )}
        >
          <div data-enter="draw">
            <LineIcon name={cardIcons[i] ?? "question"} className="size-11 text-gold lg:size-13" />
          </div>
          <h2 className="mt-6 text-title-2">{section.title}</h2>
          <p className="mt-3 max-w-[52ch] text-muted">{section.text}</p>
        </section>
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
          data-enter="rise"
          className="grid gap-x-8 gap-y-3 border-t border-line py-8 lg:grid-cols-12 lg:py-12"
        >
          <h2 className="text-title-2 lg:col-span-5">{section.title}</h2>
          <p className="max-w-[60ch] text-muted lg:col-span-7 lg:text-title-3">{section.text}</p>
        </section>
      ))}
    </div>
  );
}

const layouts = {
  story: Story,
  steps: Steps,
  questions: Questions,
  cards: Cards,
  plain: Plain,
};

export function ContentPage({ name }: { name: ContentName | LegalPage }) {
  const t = useTranslations("ContentPage");
  const { title, intro, sections } = useMessages().Content[name];
  const { layout, picture }: Look = looks[name] ?? { layout: "plain" };
  const Layout = layouts[layout];

  return (
    <>
      <PageHeader title={title} intro={intro} picture={picture}>
        {draftPages.includes(name) && <Remark className="mt-6">{t("draft")}</Remark>}
      </PageHeader>
      <div className="page-margins pt-8 pb-20 lg:pt-16 lg:pb-32">
        <Layout sections={sections} />
      </div>
      <EndBand title={t("endTitle")} text={t("endText")}>
        <ButtonLink href="/shop">{t("shop")}</ButtonLink>
        <ButtonLink href="/contact" variant="text">
          {t("contact")}
        </ButtonLink>
      </EndBand>
    </>
  );
}
