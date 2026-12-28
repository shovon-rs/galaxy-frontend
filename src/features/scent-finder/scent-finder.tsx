"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button, ButtonLink } from "@/components/button";
import { moods, strengths, type ProductSummary } from "@/data/schemas/product";
import { cn } from "@/lib/cn";
import { ProductCard } from "@/features/shop";
import { characters, matchOils, type Answers } from "./score";

const questions = [
  { key: "mood", options: moods },
  { key: "character", options: characters },
  { key: "strength", options: strengths },
  { key: "audience", options: ["women", "men", "any"] },
] as const;

/** Four short questions, scored in the browser. Answers are never stored or sent. */
export function ScentFinder({ products }: { products: ProductSummary[] }) {
  const t = useTranslations("Finder");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Announce each new question, but do not take the focus when the page first opens.
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  if (step >= questions.length) {
    const complete = answers as Answers;
    return (
      <section>
        <h2 ref={heading} tabIndex={-1} className="opening text-display outline-none">
          {t("results")}
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-6">
          {matchOils(complete, products).map(({ product, reasons }, i) => (
            <li
              key={product.id}
              className="opening [--rise:0rem]"
              style={{ "--order": i + 1 } as CSSProperties}
            >
              <ProductCard product={product} headingLevel="h3">
                <p className="mt-3 text-small text-muted">
                  {t("because")}{" "}
                  {reasons
                    .map((reason) =>
                      reason === "character"
                        ? t(`reasons.character.${complete.character}`)
                        : reason === "mood"
                          ? t(`reasons.mood.${complete.mood}`)
                          : t(`reasons.strength.${complete.strength}`),
                    )
                    .join(", ")}
                </p>
              </ProductCard>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button
            variant="secondary"
            onClick={() => {
              setAnswers({});
              go(0);
            }}
          >
            {t("again")}
          </Button>
          <ButtonLink href="/shop" variant="text">
            {t("all")}
          </ButtonLink>
        </div>
      </section>
    );
  }

  const { key, options } = questions[step];

  return (
    <section className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div aria-hidden="true" className="mb-5 flex max-w-3xl gap-2">
          {questions.map((question, i) => (
            <span
              key={question.key}
              className={cn(
                "h-0.5 flex-1 rounded-full transition-colors duration-600",
                i <= step ? "bg-gold" : "bg-line",
              )}
            />
          ))}
        </div>
        <p className="text-small text-muted">
          {t("progress", { step: step + 1, total: questions.length })}
        </p>
        {/* New for each question, so it comes in again. */}
        <h2
          key={key}
          ref={heading}
          tabIndex={-1}
          className="opening mt-3 text-display text-balance outline-none"
        >
          {t(`questions.${key}`)}
        </h2>
        <ul key={`${key}-options`} className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2 lg:mt-12">
          {options.map((option, i) => (
            <li
              key={option}
              className="opening [--rise:0rem]"
              style={{ "--order": 1 + i / 2 } as CSSProperties}
            >
              <button
                type="button"
                aria-pressed={answers[key] === option}
                onClick={() => {
                  setAnswers({ ...answers, [key]: option });
                  go(step + 1);
                }}
                className="flex min-h-18 w-full items-center rounded-2xl border border-control bg-surface px-6 text-start text-title-3 transition-[color,border-color,background-color] duration-300 hover:border-gold hover:bg-gold/10 hover:text-gold-bright aria-pressed:border-gold aria-pressed:text-gold-bright"
              >
                {t(`options.${key}.${option}` as Parameters<typeof t>[0])}
              </button>
            </li>
          ))}
        </ul>
        {step > 0 && (
          <Button variant="text" className="mt-6" onClick={() => go(step - 1)}>
            {t("back")}
          </Button>
        )}
      </div>
      {/* A different oil beside each question. */}
      <div
        aria-hidden="true"
        className="relative hidden aspect-4/5 overflow-hidden rounded-3xl lg:col-span-5 lg:block"
      >
        {questions.map((question, i) => {
          const product = products[(i * 2) % products.length];
          return (
            product && (
              <Image
                key={question.key}
                src={product.images[0].src}
                alt=""
                fill
                sizes="(min-width: 64rem) 40vw, 1px"
                className={cn(
                  "object-cover transition-opacity duration-600 ease-oil",
                  i !== step && "opacity-0",
                )}
              />
            )
          );
        })}
      </div>
    </section>
  );
}
