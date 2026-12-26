"use client";

import { cn } from "@/lib/cn";

type Option = { value: string; label: string; detail?: string; unavailable?: boolean };

type OptionGroupProps = {
  legend: string;
  name: string;
  options: Option[];
  /** Tiles for a choice with a price, pills for a filter. */
  look?: "tiles" | "pills";
  /** Give "value" when the choice is kept elsewhere, or "defaultValue" when it is not. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
};

// One line that slides sideways when it is too long. The padding leaves room for focus outlines.
const PILL_ROW =
  "relative -mx-5 flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] md:-mx-8 md:px-8 lg:-mx-1 lg:px-1";

/** Native radio buttons drawn as tiles or pills. */
export function OptionGroup({
  legend,
  name,
  options,
  look = "tiles",
  value,
  defaultValue,
  onChange,
}: OptionGroupProps) {
  const tiles = look === "tiles";
  return (
    <fieldset className="min-w-0">
      <legend className={tiles ? "mb-3 text-small text-muted" : "sr-only"}>{legend}</legend>
      <div className={tiles ? "grid grid-cols-3 gap-2.5" : PILL_ROW}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "relative border text-center transition-[color,border-color,background-color,box-shadow] duration-300",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink",
              tiles
                ? "flex min-h-20 flex-col justify-center rounded-2xl border-control bg-surface px-2 has-checked:border-gold has-checked:bg-gold/10 has-checked:shadow-[inset_0_0_0_1px] has-checked:shadow-gold"
                : "inline-flex min-h-11 items-center shrink-0 rounded-full border-control px-5 whitespace-nowrap has-checked:border-gold has-checked:bg-gold has-checked:font-medium has-checked:text-canvas",
              option.unavailable
                ? "cursor-not-allowed text-muted line-through"
                : "cursor-pointer hover:border-ink",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              disabled={option.unavailable}
              {...(value === undefined
                ? { defaultChecked: option.value === defaultValue }
                : { checked: option.value === value })}
              onChange={() => onChange?.(option.value)}
              className="sr-only"
            />
            <span className={tiles ? "text-title-3" : undefined}>{option.label}</span>
            {option.detail && (
              <span className="mt-0.5 text-small text-muted tabular-nums">{option.detail}</span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
