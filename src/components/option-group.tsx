"use client";

import { cn } from "@/lib/cn";

type Option = { value: string; label: string; unavailable?: boolean };

type OptionGroupProps = {
  legend: string;
  name: string;
  options: Option[];
  defaultValue?: string;
  onChange?: (value: string) => void;
};

/** Native radio buttons drawn as tiles, used for bottle sizes. */
export function OptionGroup({ legend, name, options, defaultValue, onChange }: OptionGroupProps) {
  return (
    <fieldset>
      <legend className="mb-2 text-small font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "relative inline-flex min-h-12 min-w-20 items-center justify-center rounded-sm border border-control px-4 transition-colors duration-150",
              "has-checked:border-amber has-checked:font-medium has-checked:ring-1 has-checked:ring-amber",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink",
              option.unavailable
                ? "cursor-not-allowed border-line text-muted line-through"
                : "cursor-pointer hover:border-ink",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              disabled={option.unavailable}
              defaultChecked={option.value === defaultValue}
              onChange={() => onChange?.(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
