import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

type TextFieldProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  hint?: string;
  error?: string;
};

export function TextField({ label, hint, error, className, ...props }: TextFieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? hint;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-small font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          "min-h-12 w-full rounded-sm border bg-surface px-4 transition-colors duration-150 disabled:border-line disabled:bg-canvas disabled:text-muted",
          error ? "border-error" : "border-control hover:border-ink",
        )}
        {...props}
      />
      {message && (
        <p id={messageId} className={cn("mt-2 text-small", error ? "text-error" : "text-muted")}>
          {message}
        </p>
      )}
    </div>
  );
}
