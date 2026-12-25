"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/button";
import { moods, strengths, type ProductSummary } from "@/data/schemas/product";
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
        <h2 ref={heading} tabIndex={-1} className="text-title-2 outline-none">
          {t("results")}
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 lg:gap-x-8">
          {matchOils(complete, products).map(({ product, reasons }) => (
            <li key={product.id}>
              <ProductCard product={product} headingLevel="h3" />
              <p className="mt-2 text-small text-muted">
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
    <section>
      <p className="text-small text-muted">
        {t("progress", { step: step + 1, total: questions.length })}
      </p>
      <h2 ref={heading} tabIndex={-1} className="mt-2 text-title-1 outline-none">
        {t(`questions.${key}`)}
      </h2>
      <ul className="mt-8 max-w-3xl border-t border-line">
        {options.map((option) => (
          <li key={option} className="border-b border-line">
            <button
              type="button"
              aria-pressed={answers[key] === option}
              onClick={() => {
                setAnswers({ ...answers, [key]: option });
                go(step + 1);
              }}
              className="flex min-h-16 w-full items-center text-start text-title-3 transition-[color,padding] duration-150 hover:ps-3 hover:text-amber aria-pressed:font-medium aria-pressed:text-amber"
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
    </section>
  );
}
