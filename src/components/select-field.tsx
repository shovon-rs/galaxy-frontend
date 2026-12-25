import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

type SelectFieldProps = Omit<ComponentProps<"select">, "id" | "children"> & {
  label: string;
  options: { value: string; label: string }[];
};

export function SelectField({ label, options, className, ...props }: SelectFieldProps) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-small text-muted">
        {label}
      </label>
      <select
        id={id}
        className={cn(
          "min-h-11 w-full cursor-pointer rounded-none border-b border-control bg-canvas pe-6 transition-colors duration-150 hover:border-ink",
          Boolean(props.value) && "font-medium",
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
