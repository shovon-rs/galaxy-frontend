import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import type { Product } from "@/data/schemas/product";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-8">
      <h2 className="mb-3 text-title-3">{title}</h2>
      {children}
    </section>
  );
}

function Rows({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl>
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 py-1.5">
          <dt className="text-muted">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProductDetails({ product }: { product: Product }) {
  const t = useTranslations("Product");
  const { notes } = product;

  return (
    <div className="mt-10 lg:mt-14">
      <Section title={t("notes")}>
        <Rows
          rows={[
            [t("top"), notes.top.join(", ")],
            [t("heart"), notes.heart.join(", ")],
            [t("base"), notes.base.join(", ")],
          ]}
        />
      </Section>
      <Section title={t("details")}>
        <p className="mb-4 max-w-[60ch]">{product.description}</p>
        <Rows
          rows={[
            [t("strengthLabel"), t(`strength.${product.strength}`)],
            [t("familyLabel"), t(`family.${product.family}`)],
            [t("audienceLabel"), t(`audience.${product.audience}`)],
            [t("moodLabel"), product.moods.map((mood) => t(`mood.${mood}`)).join(", ")],
            [t("code"), product.code],
          ]}
        />
      </Section>
      <Section title={t("useTitle")}>
        <p className="max-w-[60ch]">{t("useText")}</p>
      </Section>
      {product.ingredients && (
        <Section title={t("ingredientsTitle")}>
          <p className="max-w-[60ch]">{product.ingredients}</p>
        </Section>
      )}
      <Section title={t("deliveryTitle")}>
        <p className="max-w-[60ch]">{t("deliveryText")}</p>
      </Section>
    </div>
  );
}
