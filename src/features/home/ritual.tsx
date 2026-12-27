import Image from "next/image";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/button";
import poster from "../../../public/images/falling-drop-poster.webp";
import { BackgroundVideo } from "@/components/background-video";

const steps = ["one", "two", "three"] as const;
// The edges fade into the page. The button of the video stays clear, so only the pictures fade.
const pictureStyle =
  "absolute inset-0 h-full w-full max-w-none object-cover wide:w-[128%] mask-y-from-82% mask-y-to-100% wide:mask-l-from-55% wide:mask-l-to-95% wide:rtl:mask-l-from-100% wide:rtl:mask-r-from-55% wide:rtl:mask-r-to-95%";

/** How to wear the oil, beside a drop that falls onto skin. */
export function Ritual() {
  const t = useTranslations("Home");

  return (
    <section className="relative overflow-clip wide:flex wide:min-h-[min(100svh,64rem)] wide:items-center">
      {/* On wide screens the picture moves aside, so the drop falls next to the text. */}
      <div
        data-enter="fade"
        data-bleed
        className="group/picture relative aspect-square max-h-[70svh] w-full overflow-hidden wide:absolute wide:inset-y-0 wide:start-[22%] wide:w-[78%] wide:aspect-auto wide:max-h-none"
      >
        <Image
          src={poster}
          alt=""
          sizes="(max-aspect-ratio: 1/1) 178vw, 100vw"
          // Hidden once the video covers it, or it would show through the faded edges.
          className={`${pictureStyle} transition-opacity delay-500 duration-300 group-has-[video[data-shown]]/picture:opacity-0`}
        />
        <BackgroundVideo name="falling-drop" className={pictureStyle} />
      </div>
      <div className="page-margins relative pt-4 pb-24 wide:py-32">
        <div className="wide:max-w-[27rem] flat:max-w-[22rem]">
          <h2 data-enter="title" className="text-title-1">
            {t("ritualTitle")}
          </h2>
          <ol className="mt-8 space-y-7 wide:mt-12 wide:space-y-9">
            {steps.map((step) => (
              <li key={step} data-enter="end">
                <h3 className="text-title-3 font-medium">{t(`ritual.${step}Title`)}</h3>
                <p className="mt-1 text-muted">{t(`ritual.${step}Text`)}</p>
              </li>
            ))}
          </ol>
          <div data-enter="fade">
            <ButtonLink href="/how-to-use" variant="text" className="mt-8">
              {t("ritualLink")}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
