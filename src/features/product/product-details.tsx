import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import type { Product } from "@/data/schemas/product";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section data-enter="rise" className="border-t border-line py-8">
      <h2 className="mb-4 text-title-2">{title}</h2>
      {children}
    </section>
  );
}

function Rows({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl>
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 py-2">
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
        <div className="@container">
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line @md:grid-cols-3">
            {(["top", "heart", "base"] as const).map((layer) => (
              <div key={layer} className="bg-surface p-5">
                <dt className="text-small text-gold">{t(layer)}</dt>
                <dd className="mt-1.5 @md:mt-6">{notes[layer].join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section title={t("details")}>
        <p className="mb-5 max-w-[60ch] text-title-3 text-muted">{product.description}</p>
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
        <p className="max-w-[60ch] text-muted">{t("useText")}</p>
      </Section>
      {product.ingredients && (
        <Section title={t("ingredientsTitle")}>
          <p className="max-w-[60ch]">{product.ingredients}</p>
        </Section>
      )}
      <Section title={t("deliveryTitle")}>
        <p className="max-w-[60ch] text-muted">{t("deliveryText")}</p>
      </Section>
    </div>
  );
}
