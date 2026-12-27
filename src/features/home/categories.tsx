import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/section-heading";

const categories = [
  { name: "women", href: "/shop?for=women", image: "/images/products/pale-iris.webp" },
  { name: "men", href: "/shop?for=men", image: "/images/products/sandal-road.webp" },
  { name: "oud", href: "/shop?family=oud", image: "/images/products/night-oud.webp" },
  { name: "wholesale", href: "/wholesale", image: "/images/film-oil.webp" },
] as const;

/** The main ways into the shop, straight after the opening video. */
export function Categories() {
  const t = useTranslations("Home");
  return (
    <section className="page-margins pt-14 pb-8 lg:pt-24 lg:pb-12">
      <SectionHeading title={t("categoriesTitle")} />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6 flat:grid-cols-4">
        {categories.map(({ name, href, image }) => (
          <li key={name} data-enter="card">
            <Link
              href={href}
              className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl border border-line p-4 transition-colors duration-300 hover:border-gold/60 sm:p-6"
            >
              <Image
                data-enter="picture"
                src={image}
                alt=""
                fill
                sizes="(min-width: 64rem) 24vw, 46vw"
                className="-z-20 object-cover transition-transform duration-600 ease-oil group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-linear-to-t from-canvas from-12% via-canvas/50 via-45% to-canvas/10"
              />
              <span className="flex items-end justify-between gap-2">
                <span className="text-title-3 font-medium sm:text-title-2 sm:font-light flat:text-title-3">
                  {t(`categories.${name}`)}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden size-11 shrink-0 place-items-center rounded-full bg-gold text-canvas transition-colors duration-300 group-hover:bg-gold-bright sm:grid flat:hidden rtl:-scale-x-100"
                >
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor">
                    <path d="M6 3l5 5-5 5" strokeWidth="1.75" />
                  </svg>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
