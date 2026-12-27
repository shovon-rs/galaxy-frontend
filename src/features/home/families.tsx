import Image from "next/image";
import { useTranslations } from "next-intl";
import { scentFamilies, type ProductSummary } from "@/data/schemas/product";
import { Link } from "@/i18n/navigation";

/** Scent families as large words. On wide screens, pointing at one shows its bottle. */
export function Families({ products }: { products: ProductSummary[] }) {
  const t = useTranslations("Home");
  const names = useTranslations("Product.family");
  const families = scentFamilies.flatMap((family) => {
    const product = products.find((candidate) => candidate.family === family);
    return product ? [{ family, image: product.images[0].src }] : [];
  });

  return (
    <section className="page-margins section-space overflow-x-clip">
      <div className="max-w-[44rem]">
        <h2 data-enter="title" className="text-title-1">
          {t("familiesTitle")}
        </h2>
        <p data-enter="rise" className="mt-4 text-muted wide:mt-5 wide:text-title-3">
          {t("familiesText")}
        </p>
      </div>
      <ul className="group/list relative mt-10 border-t border-line wide:mt-16">
        {families.map(({ family, image }) => (
          <li key={family} className="group/item border-b border-line wide:me-[42%]">
            <Link
              href={`/shop?family=${family}`}
              className="grid min-h-20 grid-cols-[1fr_4rem] items-center gap-x-6 transition-colors duration-300 group-has-[a:hover]/list:text-muted hover:text-gold-bright! focus-visible:text-gold-bright wide:min-h-24 wide:grid-cols-[1fr_1fr] flat:min-h-16"
            >
              {/* Only the words move: the large picture is placed against the whole list. */}
              <span data-enter="start" className="py-3">
                <span className="block text-title-2 font-light wide:text-title-1">
                  {names(family)}
                </span>
                <span className="mt-0.5 block text-small text-muted wide:hidden">
                  {t(`families.${family}`)}
                </span>
              </span>
              <span data-enter="end" className="hidden text-muted wide:block">
                {t(`families.${family}`)}
              </span>
              <Image
                data-enter="fade"
                src={image}
                alt=""
                width={1200}
                height={1500}
                sizes="(min-width: 64rem) 40vw, 5rem"
                className="my-2 h-20 w-16 rounded-lg object-cover transition-opacity duration-600 ease-oil wide:pointer-events-none wide:absolute wide:end-0 wide:top-0 wide:my-0 wide:h-full wide:w-[37%] wide:rounded-3xl wide:opacity-0 wide:group-hover/item:opacity-100 wide:group-has-focus-visible/item:opacity-100 wide:group-first/item:group-not-has-[a:hover,a:focus-visible]/list:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
