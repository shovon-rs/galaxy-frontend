import Image from "next/image";
import { useTranslations } from "next-intl";
import { BackgroundVideo } from "@/components/background-video";
import { Link } from "@/i18n/navigation";
import { SlidingRow } from "@/components/sliding-row";

const films = [
  { name: "oil", href: "/how-to-use" },
  { name: "gold", href: "/shop" },
  { name: "desert", href: "/shop/desert-amber" },
  { name: "dubai", href: "/about" },
] as const;

const pictureStyle = "absolute inset-0 h-full w-full object-cover";

/** Four short silent films. Each plays only while it is on the screen. */
export function Films() {
  const t = useTranslations("Home");
  return (
    <section className="page-margins py-14 lg:py-24">
      <SlidingRow
        title={t("filmsTitle")}
        className="auto-cols-[min(72%,20rem)] lg:auto-cols-[calc((100%-4.5rem)/4)]"
      >
        {films.map(({ name, href }) => (
          <li
            key={name}
            data-enter="card"
            className="relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl border border-line p-5 transition-colors duration-300 hover:border-gold/60 lg:p-6"
          >
            <Image
              src={`/images/film-${name}.webp`}
              alt=""
              width={600}
              height={800}
              sizes="(min-width: 64rem) 24vw, 20rem"
              className={pictureStyle}
            />
            <BackgroundVideo name={`film-${name}`} className={pictureStyle} />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-canvas/95 from-5% via-canvas/45 via-35% to-transparent to-65%"
            />
            <h3 className="relative text-title-2">
              <Link href={href} className="after:absolute after:-inset-96">
                {t(`films.${name}Title`)}
              </Link>
            </h3>
            <p className="relative mt-1.5 text-small">{t(`films.${name}Text`)}</p>
          </li>
        ))}
      </SlidingRow>
    </section>
  );
}
