import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { fieldStyle, labelStyle } from "./field-style";

type SelectFieldProps = Omit<ComponentProps<"select">, "id" | "children"> & {
  label: string;
  options: { value: string; label: string }[];
};

export function SelectField({ label, options, className, ...props }: SelectFieldProps) {
  const id = useId();
  return (
    <div className={cn("relative", className)}>
      <select
        id={id}
        className={cn(fieldStyle(), "cursor-pointer appearance-none truncate pe-11")}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <label htmlFor={id} className={labelStyle}>
        {label}
      </label>
      <svg
        viewBox="0 0 12 12"
        aria-hidden="true"
        className="pointer-events-none absolute end-5 top-1/2 size-3 -translate-y-1/2 text-gold"
      >
        <path d="m1 3.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
