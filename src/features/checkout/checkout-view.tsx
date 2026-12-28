"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/button";
import { HandoffPanel } from "@/components/handoff-panel";
import { TextAreaField, TextField } from "@/components/text-field";
import { orderService, type Handoff } from "@/data/orders";
import { orderSchema } from "@/data/schemas/order";
import type { ProductSummary } from "@/data/schemas/product";
import { resolveCart, useCart } from "@/features/cart";
import { focusField, invalidFields, readForm } from "@/lib/form";
import { formatPrice } from "@/lib/money";
import { useInBrowser } from "@/lib/use-in-browser";
import { Entrances } from "@/motion/entrances";

type ReadyOrder = Handoff & { reference: string; itemsKey: string };

const contactFields = [
  { name: "customer.name", key: "name", autoComplete: "name", wide: true },
  { name: "customer.phone", key: "phone", autoComplete: "tel", type: "tel" },
  { name: "customer.email", key: "email", autoComplete: "email", type: "email", optional: true },
] as const;

const addressFields = [
  { name: "address.country", key: "country", autoComplete: "country-name" },
  { name: "address.city", key: "city", autoComplete: "address-level2" },
  { name: "address.line1", key: "line1", autoComplete: "address-line1", wide: true },
  { name: "address.line2", key: "line2", autoComplete: "address-line2", optional: true },
  { name: "address.postalCode", key: "postalCode", autoComplete: "postal-code", optional: true },
] as const;

export function CheckoutView({ products }: { products: ProductSummary[] }) {
  const t = useTranslations("Checkout");
  const words = useTranslations("Product");
  const cartWords = useTranslations("Cart");
  const locale = useLocale();
  const items = useCart((state) => state.items);
  const clear = useCart((state) => state.clear);
  const inBrowser = useInBrowser();
  const [problems, setProblems] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState<ReadyOrder>();

  if (!inBrowser) return <div aria-busy="true" className="min-h-96" />;

  const { lines, totalMinor } = resolveCart(items, products);
  const available = lines.filter((line) => line.variant);
  const itemsKey = JSON.stringify(
    available.map(({ variantId, quantity }) => [variantId, quantity]),
  );

  if (available.length === 0) {
    return (
      <>
        <p className="mb-8">{cartWords("empty")}</p>
        <ButtonLink href="/shop">{cartWords("shop")}</ButtonLink>
      </>
    );
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const element = event.currentTarget;
    const parsed = orderSchema.safeParse({
      ...readForm(element),
      items: available.map(({ variantId, quantity }) => ({ variantId, quantity })),
    });
    if (!parsed.success) {
      const names = invalidFields(parsed.error);
      setProblems(names);
      focusField(element, names[0]);
      return;
    }
    setProblems([]);
    const result = await orderService.submit(parsed.data, products);
    if (result.status === "payment") window.location.assign(result.redirectUrl);
    setFailed(result.status === "error");
    if (result.status === "handoff") setReady({ ...result, itemsKey });
  };

  // A message written for an older cart must not be sent.
  const current = ready?.itemsKey === itemsKey ? ready : undefined;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <section
        aria-label={t("summary")}
        className="opening [--order:1] [--rise:0rem] lg:order-2 lg:col-span-4 lg:col-start-9 rounded-3xl border border-line bg-surface p-6 lg:sticky lg:top-24 lg:self-start lg:p-8"
      >
        <h2 className="mb-4 text-title-2">{t("summary")}</h2>
        <ul className="border-y border-line py-3">
          {available.map(({ variantId, quantity, product, variant }) => (
            <li key={variantId} className="flex items-center gap-4 py-2">
              <Image
                src={product!.images[0].src}
                alt=""
                width={1200}
                height={1500}
                sizes="4rem"
                className="h-16 w-13 shrink-0 rounded-lg object-cover"
              />
              <span className="flex-1">
                {product!.name}
                <span className="block text-small text-muted">
                  {words("sizeMl", { size: variant!.sizeMl })} × {quantity}
                </span>
              </span>
              <span className="shrink-0 tabular-nums">
                {formatPrice(variant!.priceMinor * quantity, locale)}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-baseline justify-between gap-4">
          <span>{cartWords("total")}</span>
          <span className="text-title-2 tabular-nums">{formatPrice(totalMinor, locale)}</span>
        </p>
        <ButtonLink href="/cart" variant="text" className="mt-2 text-small">
          {t("changeCart")}
        </ButtonLink>
        {available.length < lines.length && (
          <p className="mt-3 text-small text-error">{t("someUnavailable")}</p>
        )}
      </section>

      <div className="opening [--rise:0rem] lg:order-1 lg:col-span-7">
        {current && (
          <>
            <HandoffPanel
              title={t("ready")}
              reference={current.reference}
              text={current.text}
              links={current.links}
              onEdit={() => setReady(undefined)}
            />
            <p className="mt-8 border-t border-line pt-6 text-small text-muted">
              {t("keepCart")}{" "}
              <button
                type="button"
                onClick={clear}
                className="min-h-11 text-ink underline underline-offset-4"
              >
                {t("clearCart")}
              </button>
            </p>
          </>
        )}
        {/* Kept on the page while hidden, so "Change details" brings the typed values back. */}
        <form noValidate onSubmit={submit} hidden={Boolean(current)}>
          {[
            { title: t("details"), fields: contactFields },
            { title: t("addressTitle"), fields: addressFields },
          ].map(({ title, fields }) => (
            <section key={title} className="mb-12">
              <h2 className="mb-5 text-title-2">{title}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map((field) => (
                  <TextField
                    key={field.name}
                    name={field.name}
                    type={"type" in field ? field.type : "text"}
                    autoComplete={field.autoComplete}
                    required={!("optional" in field)}
                    label={
                      "optional" in field ? t("optional", { label: t(field.key) }) : t(field.key)
                    }
                    error={problems.includes(field.name) ? t(`errors.${field.key}`) : undefined}
                    className={"wide" in field ? "sm:col-span-2" : undefined}
                  />
                ))}
              </div>
            </section>
          ))}
          <TextAreaField name="note" maxLength={500} label={t("optional", { label: t("note") })} />

          <h2 className="mt-12 mb-5 text-title-2">{t("nextTitle")}</h2>
          <ol className="grid gap-6 sm:grid-cols-3">
            {[t("next1"), t("next2"), t("next3")].map((step, i) => (
              <li key={step} data-enter="rise" className="border-t border-gold/50 pt-4 text-muted">
                <span aria-hidden="true" className="mb-2 block text-title-2 text-gold">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          {failed && (
            <p role="alert" className="mt-6 text-error">
              {t("failed")}
            </p>
          )}
          <Button type="submit" className="mt-8 w-full sm:w-auto">
            {t("prepare")}
          </Button>
          <p className="mt-4 max-w-[52ch] text-small text-muted">{t("privacy")}</p>
        </form>
      </div>
      <Entrances />
    </div>
  );
}
